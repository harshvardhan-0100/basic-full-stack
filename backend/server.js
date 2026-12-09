import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('server is ready');
});

app.get('/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "The Programmer",
            joke: "Why do programmers prefer dark mode? Because light attracts bugs."
        },
        {
            id: 2,
            title: "The Database",
            joke: "Why did the database administrator leave his wife? She had too many relationships."
        },
        {
            id: 3,
            title: "The Wi-Fi",
            joke: "Why was the Wi-Fi feeling lonely? It couldn't find a connection."
        },
        {
            id: 4,
            title: "The Math Book",
            joke: "Why was the math book sad? It had too many problems."
        },
        {
            id: 5,
            title: "The Computer",
            joke: "Why did the computer go to the doctor? It caught a virus."
        }
    ]

    res.json(jokes); 
});

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Server is running at https://localhost:${port}`);
}); 