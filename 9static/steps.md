1. write inex.html any
2. open terminal
3. nmp init -y
4. npm install express
5. create file name "server.js"
7. paste this code 
const express = require('express');

const path = require('path');

const app = express();

const PORT = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, 'index.html'));
    
});

app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});

6. in terminal - node server.js

