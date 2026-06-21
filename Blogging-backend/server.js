const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const ConnectDB = require("./config/db")

dotenv.config();
ConnectDB();

const app = express();
app.use(cors())
app.use(express.json());



const PORT  = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at PORT:${PORT}`));
