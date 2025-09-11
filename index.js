const express = require('express');
const app = express();
const port = 8080; 
const path = require('path');
app.use(express.urlencoded({ extended: true }));



app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));
app.use(express.static( path.join(__dirname , "public")));

// added posts definition so it's defined when rendering
const posts = [
    { username: 'user1', content: 'This is the first post' },
    { username: 'user2', content: 'This is the second post' },
    { username: 'user3', content: 'This is the third post' }
];

app.get('/posts' , (req,res) => {
    res.render('index.ejs', { posts });
});
app.listen (port , ()=> {
    console.log('listening on port :8080');
});