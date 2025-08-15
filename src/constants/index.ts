import dotenv from 'dotenv';

dotenv.config();

const MONGO_URL = `mongodb://localhost:27017/${process.env.DB_NAME}`;

export { MONGO_URL };