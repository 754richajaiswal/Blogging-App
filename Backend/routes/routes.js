const express = require('express');
const router = express.Router();

const {
    createPost,
    getallPosts,
    deletePost,
    updatePost,
    getPostByID
} = require('../controllers/controllers');

router.post('/create', createPost);
router.get('/getall', getallPosts);
router.delete('/delete/:id', deletePost);
router.put('/update/:id', updatePost);
router.get('/get/:id', getPostByID);

module.exports = router;