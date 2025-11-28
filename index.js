const express=require('express');
const app=express();
const port=8080;
const path=require("path");
const { v4: uuidv4 } =require('uuid'); 
const methodOverride = require('method-override');

app.set("views",(path.join(__dirname,"views")));
app.use(express.static(path.join(__dirname,"public")));

app.use(methodOverride("_method"));

//to parse POST reuest data
app.use(express.urlencoded({extends:true}));
app.use(express.json());



let posts=[
    {
        id: uuidv4(),
        username:"Sandhya",
        content:"I love coding"
    },
    {
        id:uuidv4(),
        username:"apnacollege",
        content:"i got selected"
    },
    {
        id:uuidv4(),
        username:"rahukumar",
        content:"i am going to picnic"
    },
];

//Implement : GET /posts  __to get data for all student
app.get("/posts",(req,res)=>{
   res.render("index.ejs",{posts});
});

//Implement : POST  /posts  __to create new post
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let {id}=uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
});

//Implement :GET /posts/:id  __to get one post in detail
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post =posts.find((p)=> id===p.id);
    res.render("show.ejs",{post});
});

//Emplement PATCH  /post/:id  __to update specific post
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post =posts.find((p)=> id===p.id);
    let newContent=req.body.content;
    post.content=newContent;
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post =posts.find((p)=> id===p.id);
    res.render("edit.ejs",{post});
});

//Destroy Route
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts =posts.filter((p)=> id !== p.id);
    res.redirect("/posts");
});


app.listen(port,()=>{
    console.log("server is listening...!");
});
