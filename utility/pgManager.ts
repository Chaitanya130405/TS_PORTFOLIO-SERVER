import { Client } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client({
  host: process.env.host,
  port: process.env.port ? parseInt(process.env.port, 10) : undefined,
  user: process.env.user,
  password: process.env.password,
  database: process.env.database,
  ssl: {
    rejectUnauthorized: false
  }
});

client.connect()
  .then(() => console.log('Connected to PostgreSQL database'))
  .catch((err: Error) => console.error('Error connecting to PostgreSQL database:', err));

export default client;
