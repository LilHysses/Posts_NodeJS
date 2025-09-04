const connection = require('../db/connection');

//HOME
exports.getPost = (req, res) => {
    const sql = "SELECT posts.*, users.u_name FROM posts JOIN users ON posts.p_u_id = users.u_id ORDER BY posts.p_id DESC";
    connection.query(sql, (err) => {
        if (err) throw err;
        res.sendFile('posts.html', {root: 'src/views'});
    });
};

exports.apiPosts = (req, res) => {
    const sql = "SELECT posts.*, users.u_name AS username FROM posts JOIN users ON posts.p_u_id = users.u_id ORDER BY posts.p_id DESC";
    connection.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: "Error en la base de datos." });
        console.log(result);
        res.json(result);
    });
};

// API to get current logged-in user ID
exports.getUser = (req, res) => {
    if (!req.session.user) return res.json({ userId: null });
    res.json({ userId: req.session.user.id });
};

//SAVE POST
exports.newPost = (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    const {p_title, p_content} = req.body;
    const sql = "INSERT INTO posts (p_title, p_content, p_u_id) VALUES (?, ?, ?)";
    connection.query(sql, [p_title, p_content, req.session.user.id], (err) => {
        if (err) throw err;
    });
    res.redirect('/posts');
};

//DELETE POST
exports.deletePost = (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    const userId = req.session.user.id;
    const {p_id} = req.params;
    const sql = "DELETE FROM posts WHERE p_id = ? AND p_u_id = ?";
    connection.query(sql, [p_id, userId], (err) => {
        if (err) throw err;
        res.redirect('/posts');
    });
};

//EDIT POST

exports.getEditPost = (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    const userId = req.session.user.id;
    const {p_id} = req.params;
    const sql = "SELECT * FROM posts WHERE p_id = ? AND p_u_id = ?";
    connection.query(sql, [p_id, userId], (err, result) => {
        if (err) throw err;
        if (result.length === 0) return res.redirect('/posts'); // No existe el post o no es del usuario
        res.sendFile('editPosts.html', {root: 'src/views'});
    })
};

exports.editPost = (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    const userId = req.session.user.id;
    const {p_id} = req.params;
    const {p_title, p_content} = req.body;
    const sql = "UPDATE posts SET p_title = ?, p_content = ? WHERE p_id = ? AND p_u_id = ?";
    connection.query(sql, [p_title, p_content, p_id, userId], (err) => {
        if (err) throw err;
        res.redirect('/posts');
    });
}