const express = require("express");
const app = express();
const path = require("path")
const port =process.env.PORT || 9999;


app.use(express.static(path.join(__dirname,"public")))
const server = app.listen(port,"0.0.0.0",()=>{
    console.log(`Chat server is on the ${port}`)
})


