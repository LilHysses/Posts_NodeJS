require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const indexRouter = require('./router/index.routes');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))


app.use('/', indexRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server Worked at http://localhost:${PORT}`)
})


