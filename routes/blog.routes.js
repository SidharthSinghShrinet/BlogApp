let {Router} = require('express');
const { addBlog, fetchAllBlogs, fetchOneBlog, updateBlog, deleteBlog } = require('../controllers/blog.controller');
const { authenticate } = require('../middlewares/auth.middleware');
let router = Router();

router.post('/add',authenticate,addBlog);
router.get('/blogs',fetchAllBlogs);
router.get('/blog/:id',fetchOneBlog);
router.patch('/blog/:id',authenticate,updateBlog);
router.delete('/blog/:id',authenticate,deleteBlog);

module.exports = router;