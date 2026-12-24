import type { ComponentType } from 'react';
import LibrarySketch from '../sketches/LibrarySketch';
import PortfolioSketch from '../sketches/PortfolioSketch';
import ShopSketch from '../sketches/ShopSketch';
import StudentSketch from '../sketches/StudentSketch';
import TodoSketch from '../sketches/TodoSketch';
import WeatherSketch from '../sketches/WeatherSketch';

export interface Project {
  /** Also the link: yoursite/#id opens the case study. */
  id: string;
  title: string;
  kind: string;
  stack: string[];
  summary: string;
  need: string;
  features: [name: string, text: string][];
  flow: [name: string, text: string][];
  point: { title: string; text: string };
  timeline?: [when: string, what: string][];
  related?: { label: string; href: string };
  /** Add these when the code or a live version is public. */
  source?: string;
  live?: string;
  tone: 'steel' | 'khaki' | 'paper' | 'sky' | 'crimson' | 'mist';
  Sketch: ComponentType;
  sketchNote: string;
}

const sample = 'Sketch made for this page, with sample data. Try it.';

/** Remove an entry here and it disappears from the whole site. */
export const projects: Project[] = [
  {
    id: 'student-records',
    title: 'Student Management System',
    kind: 'Desktop application',
    stack: ['Java', 'Swing', 'JDBC', 'SQL'],
    summary:
      'A desktop system for keeping student records, built with Java and SQL. It covers adding, editing, deleting and searching records, and produces reports for an institution.',
    need: 'An academic office keeps one record per student and touches those records all year: new admissions, corrections, leavers, class lists. In registers or loose spreadsheets, finding one student is slow, and two copies of the same record soon disagree. One database with a simple window on top solves both.',
    features: [
      ['Add, view, edit, delete', 'The four basic operations on a student record, all from the same window.'],
      ['Search', 'Finds one student without scrolling through the whole list.'],
      ['Reports', 'Turns the stored records into a summary the institution can use.'],
    ],
    flow: [
      ['Swing window', 'The forms, buttons and table a user sees.'],
      ['JDBC', 'Java’s standard database link. It carries each action across as SQL.'],
      ['SQL database', 'Stores every record and answers every search.'],
    ],
    point: {
      title: 'The window is not where the data lives',
      text: 'In a system like this the database has to be the only copy of the truth. The window asks a question, shows the answer, and asks again after every change. Watch the SQL line in the sketch: each click turns into one statement.',
    },
    tone: 'steel',
    Sketch: StudentSketch,
    sketchNote: sample,
  },
  {
    id: 'library',
    title: 'Library Management System',
    kind: 'Database project',
    stack: ['Python', 'MySQL', 'DBMS', 'CRUD'],
    summary:
      'A library system with Python in front of a MySQL database. It handles the book inventory, member records, issuing and returning, and works out fines.',
    need: 'A library has to answer three questions at any moment: what do we own, who has it, and when is it due back. On paper, each answer sits in a different register. In a database, all three come from the same few tables.',
    features: [
      ['Book inventory', 'What the library owns, and what is on the shelf right now.'],
      ['Member records', 'Who can borrow, and what they have out.'],
      ['Issue and return', 'Tracks every book from the moment it leaves until it comes back.'],
      ['Fine calculation', 'Works out what is owed when a book comes back late.'],
    ],
    flow: [
      ['Library desk', 'A book is issued or returned.'],
      ['Python', 'Checks the request and works out dates and fines.'],
      ['MySQL', 'Keeps the books, the members and the loans that join them.'],
    ],
    point: {
      title: 'The loan is the record that matters',
      text: 'Books and members are simple lists. A loan joins them: one book, one member, an issue date and a due date. Everything else follows from it. The fine is only days late multiplied by a daily rate, but it can’t be worked out unless those dates were stored.',
    },
    tone: 'khaki',
    Sketch: LibrarySketch,
    sketchNote: 'Sketch made for this page. The books, the 14 days and the ₹2 a day are sample values.',
  },
  {
    id: 'to-do',
    title: 'Android To-Do App',
    kind: 'Mobile app',
    stack: ['Android', 'Java', 'SQLite', 'Material UI'],
    summary:
      'A to-do app for Android with categories, priority levels and due dates, written in Java. Tasks are saved on the phone in a SQLite database.',
    need: 'A to-do list only helps if it is there the moment you open it, with or without a signal, and if the thing you should do next is already at the top.',
    features: [
      ['Categories', 'Keeps college work apart from everything else.'],
      ['Priority levels', 'Marks what matters most.'],
      ['Due dates', 'Shows what is close.'],
      ['Local storage', 'Tasks live on the phone, so the list opens without a connection.'],
    ],
    flow: [
      ['Material screens', 'The list, the filters and the form for a new task.'],
      ['Java', 'Handles taps, sorting and saving.'],
      ['SQLite', 'A small database file on the phone itself.'],
    ],
    point: {
      title: 'The order is the feature',
      text: 'Once every task has a priority, a list can do some of the thinking for you. In the sketch, a new high-priority task goes straight to the top, and a finished one sinks to the bottom.',
    },
    related: { label: 'See the Android course certificate', href: '#certificates' },
    tone: 'mist',
    Sketch: TodoSketch,
    sketchNote: sample,
  },
  {
    id: 'weather',
    title: 'Weather App',
    kind: 'Web application',
    stack: ['JavaScript', 'Fetch API', 'API integration', 'CSS3'],
    summary:
      'A weather app that pulls real-time conditions from an API. It has location search, a temperature unit switch and visual indicators for the weather.',
    need: 'People open a weather app to answer one question in a couple of seconds. The numbers come from somewhere else, so the real work is fetching them, handling the wait, and showing the answer so clearly that nobody has to read it twice.',
    features: [
      ['Location search', 'Type a place, get its weather.'],
      ['Unit switch', 'Celsius or Fahrenheit, without asking the server again.'],
      ['Visual indicators', 'Sun, cloud or rain is visible before you read a number.'],
      ['Live data', 'Conditions come from a weather API through the Fetch API.'],
    ],
    flow: [
      ['Search box', 'The place someone typed.'],
      ['Fetch API', 'Sends the request without reloading the page.'],
      ['Weather API', 'Answers with the current conditions.'],
      ['Screen', 'Turns the answer into a picture and a number.'],
    ],
    point: {
      title: 'Waiting and failing are part of the design',
      text: 'Live data arrives late, and sometimes not at all. An app like this needs something sensible to show while it loads and when a place isn’t found. Try searching for a made-up town in the sketch.',
    },
    tone: 'sky',
    Sketch: WeatherSketch,
    sketchNote: 'Sketch made for this page. The weather is sample data, not a live forecast.',
  },
  {
    id: 'shop',
    title: 'E-commerce UI Design',
    kind: 'Front-end development',
    stack: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    summary:
      'The front end of an online shop: product listings, a working cart, and layouts that adapt to the screen they are on.',
    need: 'A shop has two moments to get right: finding the thing, and being sure it went into the cart. Both have to work as well on a phone as on a desktop, because the shopper picks the screen.',
    features: [
      ['Product listings', 'Picture, name and price, easy to compare at a glance.'],
      ['Cart', 'Add, change the quantity, remove, and see the total move.'],
      ['Responsive layouts', 'The same page rearranges itself for narrow and wide screens.'],
    ],
    flow: [
      ['HTML', 'Gives each product and the cart a clear structure.'],
      ['CSS', 'Lays the grid out and refits it to the screen.'],
      ['JavaScript', 'Keeps the cart and the total up to date.'],
    ],
    point: {
      title: 'Adding to the cart needs an answer',
      text: 'If a tap changes nothing on screen, people tap again and end up with two. In the sketch the product flies to the cart, the count bumps and the total moves, so there is no doubt.',
    },
    tone: 'crimson',
    Sketch: ShopSketch,
    sketchNote: sample,
  },
  {
    id: 'portfolio-site',
    title: 'Portfolio Website',
    kind: 'Web development',
    stack: ['React', 'TypeScript', 'Vite', 'CSS', 'Framer Motion', 'WebGL'],
    summary:
      'The site you are looking at: one page in React and TypeScript, built around a painting that has been cut into layers so the cape can move in the wind.',
    need: 'A student portfolio has to do two things quickly: show who someone is, and back it up with things you can open. A list of claims does neither, so here the projects can be tried and the certificates link to the originals.',
    features: [
      ['A painting that moves', 'The artwork is split into the knight and everything behind him. A small shader bends the cape, strongly at the tips and hardly at all near the neck.'],
      ['Projects you can try', 'Every case study has a small interactive sketch of the features it describes.'],
      ['Certificates you can check', 'Each one opens the original PDF.'],
      ['Motion you can turn off', 'If your device asks for reduced motion, the wind and the transitions stop.'],
    ],
    flow: [
      ['Painting', 'One flat picture.'],
      ['Layers', 'The knight is cut out and the cape is painted in behind him.'],
      ['Motion map', 'A small image that says how far each part may move.'],
      ['Shader', 'Bends the cape on the graphics chip, only while it is on screen.'],
    ],
    point: {
      title: 'A map decides what may move',
      text: 'Bending the whole picture would bend the armour too. The motion map is black wherever the picture must hold still. Red marks the cape and green marks the loose brush strokes, and the brighter the colour, the further that part may move. Drag the wind up in the sketch to see it.',
    },
    timeline: [
      ['3 June 2026', 'First version committed'],
      ['8 June 2026', 'Résumé added'],
      ['9 June 2026', 'The knight arrives in the opening screen'],
      ['12 June 2026', 'Certificates added'],
    ],
    source: 'https://github.com/aarol1999steve-cmyk/portfolio',
    tone: 'paper',
    Sketch: PortfolioSketch,
    sketchNote: 'This one is the real thing. Drag the slider to change the wind.',
  },
];

export const findProject = (id: string) => projects.find((p) => p.id === id);
