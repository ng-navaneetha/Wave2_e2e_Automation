import dotenv from 'dotenv';
dotenv.config();

// Function to generate random strategy name
function generateRandomStrategyName() {
  const randomNumber = Math.floor(Math.random() * 1000000);
  return `Wave${randomNumber}`;
}

// Centralized test data for all specs

export default {
  user: {
    email: process.env.USER_EMAIL,
    password: process.env.USER_PASSWORD,
    displayName: 'DJ',
  },
  loginUrl: process.env.LOGIN_URL,
  strategy: {
    name: generateRandomStrategyName(),
    updatedName: `Wave_Updated_${Date.now().toString().slice(-4)}`,
  },
  objectives: [
    { title: 'improve revenue', description: 'revenue' },
    { title: 'increase customer satisfaction', description: 'customer satisfaction' },
  ],
  kpis: [
    { name: 'improve revenue', target: '129M' },
    { name: 'increase customer satisfaction', target: '100M' },
  ],
  aiGoal: 'we want to improve revenue',
};
