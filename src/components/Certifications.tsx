import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: 'Linux Fundamentals',
    issuer: 'Infosys Springboard',
    date: '2024',
    image: '/linux fundamentals microsoft.pdf',
    certificateLink: '/linux fundamentals microsoft.pdf',
  },
  {
    title: 'Android Application Development',
    issuer: 'NPTEL',
    date: '2024',
    image: '/AAD.pdf',
    certificateLink: '/AAD.pdf',
  },
  {
    title: 'Business Corporate Etiquette',
    issuer: 'Coursera',
    date: '2024',
    image: '/springboard certificate.pdf',
    certificateLink: '/springboard certificate.pdf',
  },
];

export default function Certifications() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="certifications"
      className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900"
    >
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6"
        ref={ref}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-subheading mb-3">
            Professional Credentials
          </p>

          <h2 className="section-heading">
            Certifications
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={encodeURI(cert.image)}
                alt={cert.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award
                    size={20}
                    className="text-blue-500"
                  />
                  <span className="text-sm text-blue-500 font-medium">
                    Certified
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 mb-1">
                  {cert.issuer}
                </p>

                <p className="text-sm text-slate-500 mb-5">
                  Issued: {cert.date}
                </p>

                <a
                  href={encodeURI(cert.certificateLink)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Certificate
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}