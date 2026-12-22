/**
 * programmes.js
 * What: Static sample data for all internship and training programmes.
 * Why: Allows the UI to display programme listings without a backend.
 *      This data will later be fetched from the API.
 * Where: src/data/programmes.js
 */

export const CATEGORIES = [
  'All',
  'Software Development',
  'Data Science',
  'Digital Marketing',
  'Design',
  'Business',
  'Cloud Computing',
];

export const programmes = [
  {
    id: 'web-development',
    title: 'Full Stack Web Development',
    category: 'Software Development',
    duration: '3 Months',
    fee: '₹8,000',
    eligibility: 'B.Tech / BCA / MCA / BSc CS (Any Year)',
    shortDescription:
      'Build real-world web applications using HTML, CSS, JavaScript, React, and Node.js.',
    skills: ['HTML & CSS', 'JavaScript', 'React.js', 'Node.js', 'MongoDB', 'REST APIs', 'Git'],
    overview:
      'This programme gives students hands-on experience building full-stack web applications from scratch. You will learn both front-end and back-end development, work on real projects, and graduate with a portfolio-ready application.',
    learningObjectives: [
      'Understand the structure and layout of web pages using HTML and CSS.',
      'Write clean, functional JavaScript for interactive user interfaces.',
      'Build component-based front-end applications using React.js.',
      'Develop RESTful APIs and server-side logic using Node.js and Express.',
      'Manage data storage using MongoDB.',
      'Follow version control best practices with Git and GitHub.',
    ],
    trainingStructure: [
      { week: 'Week 1–2', topic: 'HTML, CSS, Responsive Design' },
      { week: 'Week 3–5', topic: 'JavaScript Fundamentals and DOM Manipulation' },
      { week: 'Week 6–8', topic: 'React.js — Components, Hooks, and State' },
      { week: 'Week 9–10', topic: 'Node.js, Express, and REST API Development' },
      { week: 'Week 11', topic: 'MongoDB and Data Modelling' },
      { week: 'Week 12', topic: 'Final Project, Code Review, and Presentation' },
    ],
    projectInfo:
      'Participants build a complete full-stack project — such as a task management application or a job board — which is reviewed and graded by mentors.',
    certificateCriteria:
      'Attend at least 80% of sessions, complete all assignments, and submit a final project to receive the completion certificate.',
  },
  {
    id: 'data-science',
    title: 'Data Science and Analytics',
    category: 'Data Science',
    duration: '3 Months',
    fee: '₹9,000',
    eligibility: 'B.Tech / BSc / BCA / Any graduate with an interest in data',
    shortDescription:
      'Learn Python, data analysis, visualization, and machine learning fundamentals with hands-on projects.',
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Machine Learning Basics', 'Tableau'],
    overview:
      'This programme introduces students to the field of data science, covering data collection, cleaning, analysis, visualization, and basic machine learning techniques using Python and industry-standard tools.',
    learningObjectives: [
      'Write Python scripts for data manipulation and analysis.',
      'Use Pandas and NumPy to clean and process datasets.',
      'Create insightful visualizations using Matplotlib and Seaborn.',
      'Query and manage structured data with SQL.',
      'Build and evaluate basic machine learning models.',
      'Present data findings clearly using dashboards.',
    ],
    trainingStructure: [
      { week: 'Week 1–2', topic: 'Python for Data Science' },
      { week: 'Week 3–4', topic: 'Data Cleaning and Exploration with Pandas' },
      { week: 'Week 5–6', topic: 'Data Visualization — Matplotlib, Seaborn' },
      { week: 'Week 7–8', topic: 'SQL for Data Analysis' },
      { week: 'Week 9–10', topic: 'Introduction to Machine Learning with Scikit-learn' },
      { week: 'Week 11–12', topic: 'Capstone Project and Presentation' },
    ],
    projectInfo:
      'Participants work on a real dataset — such as e-commerce sales or student performance data — to derive insights and present findings.',
    certificateCriteria:
      'Complete all weekly assignments, submit a final data analysis project, and attend at least 80% of live sessions.',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Digital Marketing',
    duration: '2 Months',
    fee: '₹6,000',
    eligibility: 'Any graduate / final year student',
    shortDescription:
      'Master SEO, social media marketing, content strategy, Google Ads, and analytics.',
    skills: ['SEO', 'Google Ads', 'Social Media Marketing', 'Content Writing', 'Email Marketing', 'Google Analytics'],
    overview:
      'A focused programme covering the essential digital marketing skills demanded by businesses today, with practical exercises using live tools and platforms.',
    learningObjectives: [
      'Understand how search engines rank content and implement on-page and off-page SEO.',
      'Run targeted advertising campaigns on Google and Meta platforms.',
      'Build and manage social media content calendars.',
      'Write compelling content for blogs, emails, and ads.',
      'Track campaign performance using Google Analytics.',
    ],
    trainingStructure: [
      { week: 'Week 1–2', topic: 'Digital Marketing Overview and SEO Fundamentals' },
      { week: 'Week 3–4', topic: 'Google Ads and Meta Advertising' },
      { week: 'Week 5–6', topic: 'Social Media Strategy and Content Planning' },
      { week: 'Week 7–8', topic: 'Email Marketing, Analytics, and Campaign Review' },
    ],
    projectInfo:
      'Participants create and manage a small-scale digital marketing campaign for a mock brand throughout the programme.',
    certificateCriteria:
      'Complete all assignments and practical exercises, and submit a final campaign report.',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design',
    duration: '2 Months',
    fee: '₹7,000',
    eligibility: 'Any graduate with interest in design; no prior experience needed',
    shortDescription:
      'Learn user research, wireframing, prototyping, and professional UI design using Figma.',
    skills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing'],
    overview:
      'This programme teaches the principles of user-centred design, guiding students from initial research through wireframes to polished, interactive prototypes using Figma.',
    learningObjectives: [
      'Conduct user research and create user personas.',
      'Build low-fidelity wireframes to plan screen layouts.',
      'Design high-fidelity UI screens with consistent visual language.',
      'Create interactive prototypes for usability testing.',
      'Build and maintain a basic design system in Figma.',
    ],
    trainingStructure: [
      { week: 'Week 1–2', topic: 'UX Foundations — Research, Personas, and User Flows' },
      { week: 'Week 3–4', topic: 'Wireframing and Information Architecture' },
      { week: 'Week 5–6', topic: 'Visual Design Principles and UI in Figma' },
      { week: 'Week 7–8', topic: 'Prototyping, Usability Testing, and Portfolio Presentation' },
    ],
    projectInfo:
      'Participants design a complete mobile application — from research to prototype — which forms part of their design portfolio.',
    certificateCriteria:
      'Submit all design exercises, complete the final prototype, and present it in a review session.',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing Fundamentals',
    category: 'Cloud Computing',
    duration: '2 Months',
    fee: '₹7,500',
    eligibility: 'B.Tech / BCA / MCA / BSc CS',
    shortDescription:
      'Learn cloud computing concepts, AWS core services, and deploy real applications on the cloud.',
    skills: ['Cloud Concepts', 'AWS EC2', 'AWS S3', 'IAM', 'Networking Basics', 'Linux CLI', 'Deployment'],
    overview:
      'An introductory programme covering cloud computing fundamentals with practical experience deploying and managing applications using Amazon Web Services (AWS).',
    learningObjectives: [
      'Understand cloud service models: IaaS, PaaS, and SaaS.',
      'Set up and manage AWS accounts, IAM roles, and security groups.',
      'Launch and configure virtual servers using EC2.',
      'Store and manage files using S3 buckets.',
      'Deploy a basic web application to the cloud.',
    ],
    trainingStructure: [
      { week: 'Week 1–2', topic: 'Cloud Computing Concepts and AWS Overview' },
      { week: 'Week 3–4', topic: 'EC2, S3, and IAM — Core Services' },
      { week: 'Week 5–6', topic: 'Networking, Security Groups, and VPC Basics' },
      { week: 'Week 7–8', topic: 'Deploying a Web Application and Final Project' },
    ],
    projectInfo:
      'Participants deploy a web application on AWS using EC2 and S3, demonstrating a working cloud infrastructure.',
    certificateCriteria:
      'Complete all labs, submit the deployment project, and pass the final assessment.',
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    category: 'Software Development',
    duration: '6 Weeks',
    fee: '₹4,500',
    eligibility: 'Any student or fresh graduate; no prior programming experience needed',
    shortDescription:
      'Start programming from scratch. Learn Python fundamentals, problem-solving, and build small projects.',
    skills: ['Python Basics', 'Control Flow', 'Functions', 'File Handling', 'OOP', 'Libraries'],
    overview:
      'A beginner-friendly programme that takes students from zero programming knowledge to writing functional Python programs. Focus is on building a strong foundation for further learning in data science, automation, or web development.',
    learningObjectives: [
      'Understand variables, data types, and basic I/O in Python.',
      'Write conditional statements, loops, and functions.',
      'Work with lists, dictionaries, and file operations.',
      'Apply object-oriented programming concepts.',
      'Use common Python libraries for small automation tasks.',
    ],
    trainingStructure: [
      { week: 'Week 1', topic: 'Python Setup, Variables, and Data Types' },
      { week: 'Week 2', topic: 'Control Flow — Conditionals and Loops' },
      { week: 'Week 3', topic: 'Functions and Modular Programming' },
      { week: 'Week 4', topic: 'Lists, Dictionaries, and File Handling' },
      { week: 'Week 5', topic: 'Object-Oriented Programming' },
      { week: 'Week 6', topic: 'Mini Projects and Final Review' },
    ],
    projectInfo:
      'Participants build two small projects — a contact book application and a simple calculator — to demonstrate their Python skills.',
    certificateCriteria:
      'Complete all assignments and submit at least one working project.',
  },
];
