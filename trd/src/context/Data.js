// Data.js
import { 
  FaBook, 
  FaClock, 
  FaChalkboardTeacher, 
  FaChartLine, 
  FaUsers, 
  FaAward 
} from "react-icons/fa";

// Features / Intro Data
export const data = [
  {
    id: 1,
    heading: "Simple Language",
    description: "Complex trading concepts explained in easy-to-understand English for beginners.",
    icon: FaBook, // component reference, JSX nahi
  },
  {
    id: 2,
    heading: "Self-Paced Learning",
    description: "Learn at your own pace with lifetime access to all course materials and updates.",
    icon: FaClock,
  },
  {
    id: 3,
    heading: "Expert Instructors",
    description: "Learn from professional traders with years of real market experience.",
    icon: FaChalkboardTeacher,
  },
  {
    id: 4,
    heading: "Practical Strategies",
    description: "Action-oriented lessons with real-world examples and practice exercises.",
    icon: FaChartLine,
  },
  {
    id: 5,
    heading: "Community Support",
    description: "Join our active trading community and learn from fellow students.",
    icon: FaUsers,
  },
  {
    id: 6,
    heading: "Proven Results",
    description: "Our students consistently outperform market averages with our strategies.",
    icon: FaAward,
  },
];

// Courses / Trade Data
export const Trade = [
  {
    id: 1,
    title: "Forex Trading Fundamentals",
    instructor: "Instructor: Alex Thompson",
    details: "Learn the basics of forex trading with practical examples and strategies for beginners.",
    time: "12 hours",
    price: "$89.99",
    level:"Begginer",
    image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Advanced Stock Market Strategies",
    instructor: "Instructor: Sarah Williams",
    details: "Take your stock trading to the next level with advanced technical analysis and risk management.",
    time: "16 hours",
    price: "$129.99",
    level:"Advanced",
    image:"https://images.unsplash.com/photo-1468254095679-bbcba94a7066?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Cryptocurrency Trading Essentials",
    instructor: "Instructor: Michael Chen",
    details: "Master the cryptocurrency markets with proven strategies for Bitcoin, Ethereum, and more.",
    time: "14 hours",
    price: "$99.99",
    level:"Intermediate",
    image:"https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Options Trading Masterclass",
    instructor: "Instructor: Emma Roberts",
    details: "Understand options contracts and use them to enhance your investment portfolio with lower risk.",
    time: "20 hours",
    price: "$149.99",
    level:"Advanced",
    image:"https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Technical Analysis for Beginners",
    instructor: "Instructor: David Wilson",
    details: "Learn how to read charts, identify patterns, and use technical indicators to make better trading decisions.",
    time: "10 hours",
    price: "$79.99",
    level:"Begginer",
    image:"https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Day Trading Strategies",
    instructor: "Instructor: Jennifer Lopez",
    details: "Discover profitable day trading strategies with focus on risk management and psychology.",
    time: "15 hours",
    price: "$109.99",
    level:"Intermediate",
    image:"https://images.unsplash.com/photo-1560221328-12fe60f83ab8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
];
