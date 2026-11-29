const express = require('express');
const app = express()
const port = 3000

app.get('/add', (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.send(`${a + b}`)
})

app.get('/sub', (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.send(`${a - b}`)
})

app.get('/multi', (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.send(`${a * b}`)
})

app.get('/div', (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.send(`${a / b}`)
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})