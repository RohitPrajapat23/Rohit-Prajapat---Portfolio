const express = require('express');
const app= express();
const Port=3000;

 app.get ('/',(req,res)=>{
    res.send("Hello running from Nodejs");
    
})

app.listen(Port,()=>{
    console.log("Hello server runninge  on localhost using express");
})