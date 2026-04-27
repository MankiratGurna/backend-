const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const dbConnection = require('./database/dbConnection.js');
dbConnection();
const userRouter = require('./routes/userRouter');



app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// serve css and other static files
app.use(express.static(path.join(__dirname, 'public')));

// use router
app.use('/', userRouter);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});