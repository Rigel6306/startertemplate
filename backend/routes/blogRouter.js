const express = require('express')
const blogController = require('../controllers/blogController')
const router = express.Router()
router.route('/getBlogs').get(blogController.getBlogs)
router.route('/addBlog').post(blogController.setBlog)

module.exports = router
