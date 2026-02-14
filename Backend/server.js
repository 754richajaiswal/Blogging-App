const express = require('express');
const cors = require('cors');

const db = require('./config/db');

const postRoutes = require('./routes/routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/posts', postRoutes);

app.get('/', (req, res) => {
    res.send("Hari Bol......");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});