const port = 3001;

const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let name = "";  

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.get('/hello.html', (req, res) => {
    res.sendFile(__dirname + '/hello.html');
});

app.post('/submit', (req, res) => {
    name = req.body.name;
    res.redirect('/hello.html');
});

app.get('/hello', (req, res) => {
    res.send("hello " + name);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});