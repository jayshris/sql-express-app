const express = require('express');
const mysql = require('mysql2');

const app = express();

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sql_express'
});
connection.connect((err) => {
    if(err) throw err;
    console.log('Connected to MySQL database');

    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(20) NOT NULL,
            email VARCHAR(20) NOT NULL 
        )
    `;  
    connection.execute(createTableQuery, (err, results) => {
        if(err) throw err;
        console.log('Table is created');
    });
});

app.get('/',(req,res) => {
    res.send('Hello world');
})

app.listen(3000,(err)=> {
    console.log("Server is running");
})