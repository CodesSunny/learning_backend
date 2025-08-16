const express = require('express');
const path = require('path');
const hbs = require('hbs');
const app = express();
const staticFilePath = path.join(__dirname, '../public');
const viewFilesPath = path.join(__dirname, '../templates/views');
const partialsFilesPath = path.join(__dirname, '../templates/partials');
hbs.registerPartials(partialsFilesPath);    // Register partials


app.use(express.static(staticFilePath))  // for files in public folder
app.set('view engine', 'hbs');      //define template engine 
app.set('views', viewFilesPath);      //access files


app.get('/', (req,res)=>{
    res.render('index')
})

app.get('/about', (req,res)=>{
    res.render('about')
})

app.get('/services', (req,res)=>{
    res.render('services')
})

app.get('/contact', (req,res)=>{
    res.render('contact')
})


app.listen(5500);


