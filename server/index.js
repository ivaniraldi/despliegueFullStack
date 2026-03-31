const express = require("express")
const cors = require("cors")
const { Pool } = require("pg")
require("dotenv").config()

const app = express()
app.use(express.json())
app.use(cors())
app.listen(3000, ()=>{
    console.log("Server runing on port 3000")
})

const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING
})

app.get("/", async (req, res)=>{
    const result = await pool.query("SELECT * FROM users")
    const data = result.rows
    res.send(data)
})