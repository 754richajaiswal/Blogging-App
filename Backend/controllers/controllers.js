const db = require('../config/db');

exports.createPost = (req, res) => {
    const {title, content, author} = req.body;

    if (!title || !content || !author) {
        return res.status(400).json({message: "Title, content, and author are required"});
    }

    const sql = "INSERT INTO posts (title, content, author) VALUES (?, ?, ?)";

    db.query(sql, [title, content, author], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({message: "Error creating posts"});
        }

        res.status(201).json({message: "Post created successfully", postID: result.insertId,
        });
    });
};

exports.getallPosts = (req, res) => {
    const sql = "SELECT * FROM posts ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err){
            console.error(err);
            return
            res.status(500).json({message: "Error fetching posts"});
        }

        res.json(results);
    });
};

exports.deletePost = (req, res) => {
    const postID = req.params.id;

    const sql = 'DELETE FROM posts WHERE id = ?';

    db.query(sql, [postID], (err, results) => {
        if (err){
            console.error(err);
            return
            res.status(500).json({message: "Error deleting post"});
        }
        if (results.affectedRows === 0){
            return res.status(404).json({message: "Post not found"});
        }
        res.json({message: "Post deleted successfully"});
    });
};

exports.updatePost = (req, res) => {
    const postID = req.params.id;
    const {title, content, author} = req.body;

    if (!title || !content || !author) {
        return res.status(400).json({message: "Title, content, and author are required"});
    }
    const sql = "UPDATE posts SET title = ?, content = ?, author = ? WHERE id = ?";

    db.query(sql, [title, content, author, postID], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({message: "Error updating post"});
        }
        if (results.affectedRows === 0){
            return res.status(404).json({message: "Post not found"});
        }
        res.json({message: "Post updated successfully"});
    });
};

exports.getPostByID = (req, res) => {
    const {id} = req.params;

    const sql = "SELECT * FROM posts WHERE id = ?";
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({message: "Error fetching post"});
        }
        if (results.length === 0) {
            return res.status(404).json({message: "Post not found"});
        }
        res.json(results[0]);
    });
};

