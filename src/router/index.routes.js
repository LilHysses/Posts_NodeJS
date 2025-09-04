const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const postController = require('../controllers/postController');

//RUTAS LOGIN/REGISTER

router.get('/', (req, res) => {
  res.redirect('/login');
});

router.get('/login', (req, res) => {
    res.sendFile('login.html', {root: 'src/views'});
});

router.post('/login', authController.login);

router.get('/register', (req, res) => {
    res.sendFile('register.html', {root: 'src/views'});
});

router.post('/register', authController.postRegister);

router.get('/logout', authController.logout);


//RUTAS POSTS

router.get('/posts', postController.getPost);

router.post('/posts', postController.newPost);

router.get('/posts/delete/:p_id', postController.deletePost);


router.get('/api/posts', postController.apiPosts); // Route to fetch posts in JSON format

router.get('/posts/edit/:p_id', postController.getEditPost);

router.post('/posts/edit/:p_id', postController.editPost);

router.get('/api/user', postController.getUser); // New route to get current logged-in user ID

module.exports = router;