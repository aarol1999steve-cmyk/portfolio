export interface Quad {
  gl: WebGLRenderingContext;
  set: (name: string, ...v: number[]) => void;
  draw: () => void;
}

const VERTEX = 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';

/** One full-canvas rectangle with a fragment shader. Returns null when WebGL is not available. */
export function makeQuad(canvas: HTMLCanvasElement, fragment: string): Quad | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, code] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, 'precision highp float;varying vec2 uv;' + fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);

  const places: Record<string, WebGLUniformLocation | null> = {};
  return {
    gl,
    set(name, ...v) {
      const loc = (places[name] ??= gl.getUniformLocation(program, name));
      if (v.length === 1) gl.uniform1f(loc, v[0]);
      else gl.uniform2f(loc, v[0], v[1]);
    },
    draw() {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

export function loadTexture(quad: Quad, unit: number, name: string, src: string): Promise<void> {
  const { gl } = quad;
  return new Promise((done, fail) => {
    const image = new Image();
    image.onload = () => {
      try {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
        for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
        for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR);
        const program = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram;
        gl.uniform1i(gl.getUniformLocation(program, name), unit);
        done();
      } catch (e) {
        fail(e);
      }
    };
    image.onerror = fail;
    image.src = src;
  });
}

export function fit(canvas: HTMLCanvasElement, most: number) {
  const scale = Math.min(window.devicePixelRatio || 1, 1.75);
  const w = Math.max(1, Math.min(most, Math.round(canvas.clientWidth * scale)));
  const h = Math.max(1, Math.round((w * canvas.clientHeight) / Math.max(1, canvas.clientWidth)));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}
