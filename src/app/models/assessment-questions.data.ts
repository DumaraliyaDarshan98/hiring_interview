import { AssessmentQuestion } from '../interfaces/assessment-question.interface';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    topic: 'React',
    type: 'mcq',
    question: 'Which React hook is primarily used to perform side effects in functional components?',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
  },
  {
    id: 2,
    topic: 'React',
    type: 'text',
    question: 'Explain the concept of Virtual DOM in React and how it improves performance.',
  },
  {
    id: 3,
    topic: 'CSS',
    type: 'mcq',
    question: 'Which CSS property is used to create a flex container?',
    options: ['display: grid', 'display: flex', 'position: flex', 'layout: flex'],
  },
  {
    id: 4,
    topic: 'CSS',
    type: 'text',
    question: 'Explain CSS specificity and how conflicting styles are resolved.',
  },
  {
    id: 5,
    topic: 'MongoDB',
    type: 'mcq',
    question: 'In MongoDB, what is the primary data structure stored in a collection?',
    options: ['Table', 'Row', 'Document (BSON)', 'Column'],
  },
  {
    id: 6,
    topic: 'MongoDB',
    type: 'text',
    question: 'What are indexes in MongoDB and why are they important for query performance?',
  },
  {
    id: 7,
    topic: 'Node.js',
    type: 'mcq',
    question: 'What does npm stand for in the Node.js ecosystem?',
    options: [
      'Node Package Manager',
      'New Project Module',
      'Network Process Manager',
      'Node Program Manager',
    ],
  },
  {
    id: 8,
    topic: 'Node.js',
    type: 'text',
    question: 'Describe the Node.js event loop and how it handles asynchronous operations.',
  },
  {
    id: 9,
    topic: 'React',
    type: 'mcq',
    question: 'What is JSX in React?',
    options: [
      'A JavaScript database',
      'A syntax extension that allows writing HTML-like code in JavaScript',
      'A CSS preprocessor',
      'A state management library',
    ],
  },
  {
    id: 10,
    topic: 'CSS',
    type: 'mcq',
    question: 'Which box model property is included in the total width when using box-sizing: border-box?',
    options: ['Only content', 'Content and padding', 'Content, padding, and border', 'Margin only'],
  },
];
