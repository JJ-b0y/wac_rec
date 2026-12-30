import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

export const db = new Pool({
    connectionString: process.env.POSTGRES_URL,
    max: 10
});

export const connectDB = async () => {
    try {
        const connection = await db.connect();
        console.log("DATABASE CONNECTED SUCCESSFULLY!");
        connection.release();
    } catch (err) {
        console.log("Failed to connect to Database", err);
        process.exit(1);
    }
};