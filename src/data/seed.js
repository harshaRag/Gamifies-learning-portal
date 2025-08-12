export const courses = [
  {
    id: "js-basics",
    title: "JavaScript Basics",
    description: "Master the fundamentals of JavaScript programming including variables, functions, and control structures.",
    difficulty: "Beginner",
    tags: ["javascript", "fundamentals", "programming"],
    estimatedTime: "4 hours",
    lessons: [
      { id: "l1", title: "Variables and Data Types" },
      { id: "l2", title: "Functions and Scope" },
      { id: "l3", title: "Control Structures" },
      { id: "l4", title: "Objects and Arrays" },
      { id: "l5", title: "DOM Manipulation" }
    ],
    quiz: {
      questions: [
        {
          id: "q1",
          prompt: "What is the correct way to declare a variable in JavaScript?",
          choices: ["var x = 5;", "variable x = 5;", "v x = 5;", "declare x = 5;"],
          correctIndex: 0
        },
        {
          id: "q2",
          prompt: "Which of the following is NOT a JavaScript data type?",
          choices: ["String", "Boolean", "Float", "Undefined"],
          correctIndex: 2
        },
        {
          id: "q3",
          prompt: "How do you call a function named 'myFunction'?",
          choices: ["call myFunction()", "myFunction()", "call function myFunction", "Call.myFunction()"],
          correctIndex: 1
        },
        {
          id: "q4",
          prompt: "What does '===' operator do in JavaScript?",
          choices: ["Assigns a value", "Compares with type coercion", "Compares without type coercion", "Creates a function"],
          correctIndex: 2
        },
        {
          id: "q5",
          prompt: "Which method is used to add an element to the end of an array?",
          choices: ["push()", "add()", "append()", "insert()"],
          correctIndex: 0
        }
      ]
    }
  },
  {
    id: "react-fundamentals",
    title: "React Fundamentals",
    description: "Learn the core concepts of React including components, props, state, and event handling.",
    difficulty: "Intermediate",
    tags: ["react", "frontend", "components"],
    estimatedTime: "6 hours",
    lessons: [
      { id: "l1", title: "Components and JSX" },
      { id: "l2", title: "Props and State" },
      { id: "l3", title: "Event Handling" },
      { id: "l4", title: "Lifecycle Methods" },
      { id: "l5", title: "Hooks Introduction" },
      { id: "l6", title: "Conditional Rendering" }
    ],
    quiz: {
      questions: [
        {
          id: "q1",
          prompt: "What is JSX?",
          choices: ["A JavaScript library", "A syntax extension for JavaScript", "A CSS framework", "A database"],
          correctIndex: 1
        },
        {
          id: "q2",
          prompt: "How do you pass data to a component in React?",
          choices: ["Through props", "Through state", "Through methods", "Through imports"],
          correctIndex: 0
        },
        {
          id: "q3",
          prompt: "Which hook is used to manage state in functional components?",
          choices: ["useEffect", "useState", "useContext", "useReducer"],
          correctIndex: 1
        },
        {
          id: "q4",
          prompt: "What is the purpose of useEffect hook?",
          choices: ["To manage state", "To handle side effects", "To create components", "To style components"],
          correctIndex: 1
        },
        {
          id: "q5",
          prompt: "How do you conditionally render content in React?",
          choices: ["Using if-else in JSX", "Using ternary operators", "Using switch statements", "All of the above"],
          correctIndex: 1
        }
      ]
    }
  },
  {
    id: "css-mastery",
    title: "CSS Mastery",
    description: "Become proficient in CSS with advanced layout techniques, animations, and responsive design.",
    difficulty: "Intermediate",
    tags: ["css", "styling", "responsive"],
    estimatedTime: "5 hours",
    lessons: [
      { id: "l1", title: "Selectors and Specificity" },
      { id: "l2", title: "Flexbox Layout" },
      { id: "l3", title: "Grid Layout" },
      { id: "l4", title: "Responsive Design" },
      { id: "l5", title: "Animations and Transitions" }
    ],
    quiz: {
      questions: [
        {
          id: "q1",
          prompt: "Which CSS property is used to create flexible layouts?",
          choices: ["display: flex", "display: grid", "display: block", "display: inline"],
          correctIndex: 0
        },
        {
          id: "q2",
          prompt: "What does the 'justify-content' property control in Flexbox?",
          choices: ["Vertical alignment", "Horizontal alignment", "Font size", "Color"],
          correctIndex: 1
        },
        {
          id: "q3",
          prompt: "Which media query targets mobile devices?",
          choices: ["@media (min-width: 768px)", "@media (max-width: 767px)", "@media screen", "@media print"],
          correctIndex: 1
        },
        {
          id: "q4",
          prompt: "What is CSS Grid best used for?",
          choices: ["One-dimensional layouts", "Two-dimensional layouts", "Animations", "Typography"],
          correctIndex: 1
        },
        {
          id: "q5",
          prompt: "Which property creates smooth transitions between CSS states?",
          choices: ["animation", "transition", "transform", "translate"],
          correctIndex: 1
        }
      ]
    }
  },
  {
    id: "python-basics",
    title: "Python Programming",
    description: "Start your programming journey with Python, covering syntax, data structures, and basic algorithms.",
    difficulty: "Beginner",
    tags: ["python", "programming", "algorithms"],
    estimatedTime: "7 hours",
    lessons: [
      { id: "l1", title: "Python Syntax and Variables" },
      { id: "l2", title: "Data Types and Structures" },
      { id: "l3", title: "Control Flow" },
      { id: "l4", title: "Functions and Modules" },
      { id: "l5", title: "Object-Oriented Programming" },
      { id: "l6", title: "File Handling" },
      { id: "l7", title: "Error Handling" }
    ],
    quiz: {
      questions: [
        {
          id: "q1",
          prompt: "How do you create a comment in Python?",
          choices: ["// This is a comment", "/* This is a comment */", "# This is a comment", "<!-- This is a comment -->"],
          correctIndex: 2
        },
        {
          id: "q2",
          prompt: "Which data type is ordered and changeable in Python?",
          choices: ["Tuple", "Set", "List", "Dictionary"],
          correctIndex: 2
        },
        {
          id: "q3",
          prompt: "What is the correct way to define a function in Python?",
          choices: ["function myFunc():", "def myFunc():", "create myFunc():", "func myFunc():"],
          correctIndex: 1
        },
        {
          id: "q4",
          prompt: "How do you handle exceptions in Python?",
          choices: ["try/catch", "try/except", "catch/finally", "handle/error"],
          correctIndex: 1
        },
        {
          id: "q5",
          prompt: "What does the 'self' parameter represent in Python classes?",
          choices: ["The class itself", "The instance of the class", "A static method", "A private variable"],
          correctIndex: 1
        }
      ]
    }
  },
  {
    id: "web-design",
    title: "Modern Web Design",
    description: "Learn design principles, color theory, typography, and user experience for modern web applications.",
    difficulty: "Beginner",
    tags: ["design", "ui", "ux"],
    estimatedTime: "4 hours",
    lessons: [
      { id: "l1", title: "Design Principles" },
      { id: "l2", title: "Color Theory" },
      { id: "l3", title: "Typography" },
      { id: "l4", title: "User Experience" },
      { id: "l5", title: "Accessibility" }
    ],
    quiz: {
      questions: [
        {
          id: "q1",
          prompt: "What is the primary goal of good web design?",
          choices: ["To look beautiful", "To be functional and usable", "To use many colors", "To have animations"],
          correctIndex: 1
        },
        {
          id: "q2",
          prompt: "Which colors are considered complementary?",
          choices: ["Colors next to each other", "Colors opposite on the color wheel", "All warm colors", "All cool colors"],
          correctIndex: 1
        },
        {
          id: "q3",
          prompt: "What is the recommended minimum contrast ratio for normal text?",
          choices: ["3:1", "4.5:1", "7:1", "2:1"],
          correctIndex: 1
        },
        {
          id: "q4",
          prompt: "What does UX stand for?",
          choices: ["User Experience", "User Extension", "Unified Experience", "Universal Extension"],
          correctIndex: 0
        },
        {
          id: "q5",
          prompt: "Which principle suggests that similar items should be grouped together?",
          choices: ["Contrast", "Repetition", "Alignment", "Proximity"],
          correctIndex: 3
        }
      ]
    }
  }
];

export const leaderboardUsers = [
  { id: "u1", name: "Alexandra Chen", xp: 420 },
  { id: "u2", name: "Marcus Johnson", xp: 385 },
  { id: "u3", name: "Priya Patel", xp: 350 },
  { id: "u4", name: "Carlos Rodriguez", xp: 295 },
  { id: "u5", name: "Emma Thompson", xp: 280 },
  { id: "u6", name: "David Kim", xp: 245 },
  { id: "u7", name: "Sofia Andersson", xp: 180 },
  { id: "u8", name: "James Wilson", xp: 165 }
];

export const badges = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Earn your first XP",
    icon: "🎯",
    requirement: "earn_xp"
  },
  {
    id: "quiz-whiz",
    name: "Quiz Whiz",
    description: "Complete 3 quizzes",
    icon: "🧠",
    requirement: "complete_3_quizzes"
  },
  {
    id: "streak-starter",
    name: "Streak Starter",
    description: "Maintain a 3-day learning streak",
    icon: "🔥",
    requirement: "3_day_streak"
  },
  {
    id: "course-crusher",
    name: "Course Crusher",
    description: "Complete your first course",
    icon: "🏆",
    requirement: "complete_1_course"
  }
];
