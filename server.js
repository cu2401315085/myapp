const express = require('express');

const app = express();

app.get('/', async (req, res) => {

    const response = await fetch(
        'https://dog.ceo/api/breeds/image/random'
    );

    const data = await response.json();

    res.send(`
        <html>
        <head>
            <title>Dog API</title>
        </head>
        <body style="text-align:center;">
            <h1>Dog API サンプル</h1>
            <p>ランダムな犬の画像</p>

            <img src="${data.message}" width="500">

            <br><br>

            <a href="/">もう一度表示</a>
        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log('Server Start');
});