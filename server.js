const express=require('express');
const app=express();
app.listen(5000,()=>
console.log('Server running on port 5000'));
app.get('/test',(req,res)=>
res.send('Hello World'));
const db = require('./config/db');

app.get('/users', async (req, res) => {
   const [rows] = await db.query('SELECT * FROM users');

   res.json(rows);

});