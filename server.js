const express = require('express');
const cors = require('cors');
const db = require("./database.js");
const indexRoutes = require('./routes/indexRoutes.js');

const app = express();
const port = 8080;

app.use(cors());
//app.use(express.json());

app.use('/api', indexRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
});
