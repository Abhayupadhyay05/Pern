import dotenv from 'dotenv';
dotenv.config();

import pkg from 'pg';
const { Pool } = pkg;

//create a new pool instance with the database configration 
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});

pool.on('connect', () => {
    console.log('Connected to the neon postgres database');
});

pool.on('error', (err) => {
    console.error('Unexpected database error', err);
    process.exit(-1);
});

export default {
    query: (text, params) => pool.query(text, params),
    pool
};


/*
              server.js
                  |
                  ▼
                 db.js
                  |
                  ▼
          Load environment variables
                  |
                  ▼
            Import pg package
                  |
                  ▼
             Extract Pool
                  |
                  ▼
          Create Pool instance
                  |
                  ▼
          Configure Neon connection
                  |
                  ▼
          Export database object
                  |
                  ▼
          Other files can use db.query()
                  |
                  ▼
             NEON DATABASE */