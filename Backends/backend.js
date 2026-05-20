const express = require('express');

const app = express();

// const port = 5000;

// const cors = require('cors');
// app.use(cors());

// app.get('/user', (req, res) => {
//     res.send("Hello from the backend!");
// });

const jokes = [
    {
        id: 1,
        title: "Joke 1",
        content: "Why don't scientists trust atoms? Because they make up everything!"
    },
    {
        id: 2,
        title: "Joke 2",
        content: "What do you call a fake noodle? An impasta!"
    },
    {
        id: 3,  
        title: "Joke 3",
        content: "Why did the scarecrow win an award? Because he was outstanding in his field!"
    },
    {
        id: 4,
        title: "Joke 4",
        content: "Why don't skeletons fight each other? They don't have the guts!"
    },
    {
        id: 5,
        title: "Joke 5",
        content: "What do you call cheese that isn't yours? Nacho cheese!"
    }
];

app.get('/api/jokes', (req, res) => {
    res.json(jokes);
    
});

app.listen(3000, () => {
    console.log('Server iss running on port 3000');
});