import sqlite3 from 'sqlite3';

const sqlite = sqlite3.verbose();

const db = new sqlite.Database('D:\Portfolio\Ts-server', (error: Error | null) => {
    if (error) {
        console.error("Error connecting to database:", error);
    } else {
        console.log("Connected to database successfully.");
    }
});

export default db;
