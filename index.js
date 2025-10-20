const express = require("express");
const app = express();
const path = require("path");




let port = 3000;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public/css")));
app.use(express.static(path.join(__dirname,"/public/js")));



app.listen(port,()=>{
    console.log("listening at port ",port);


});


app.get("/roll",(req,res)=>{
    let diceval = Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{diceval});

});


app.get("/",(req,res)=>{
    res.render("home.ejs");
});






















// ACTIVITY

// app.get("/ig/:username",(req,res)=>{
//     const followers = ['viratkohli','shubhmangill','rohitsharma','hardikpandya'];
//     let {username} = req.params;
//     res.render("insta.ejs",{username ,followers });
// })






















// ACTIVITY






app.get("/ig/:username",(req,res)=>{
  



    let {username} = req.params;
    const data = require("./data.json");
    const instadata = data[username];
    console.log(instadata);

    res.render("insta.ejs",{ instadata});
});


