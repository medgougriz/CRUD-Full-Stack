const express = require('express');
const app = express();
const port = 7000;
const data = require('./data/data.js');
app.use(express.json());

app.get('/api/users', (req, res) => {
    res.json(data);
});

app.post('/api/users', (req, res) => {
    const {id,name,email } = req.body
    const user ={
        id:id,
        name:name,
        email:email
    }
    data.push(user);
    res.json(data);
});

app.delete('/api/users/:id/',(req, res) => {
    const id = req.params.id
    const index = data.findIndex(user => user.id == id);
    data.splice(index,1);
    res.json(data);
});

app.put('/api/users/:id/',(req, res) => {
    const idi = req.params.id;
    const {id,name,email}=req.body;
    const index = data.findIndex(user => user.id == idi);
    const user = {
        id:id,
        name:name,
        email:email
    }
    data[index] = user;
    res.json(data);
});






app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
