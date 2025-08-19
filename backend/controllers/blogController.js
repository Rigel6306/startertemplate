const blogModel = require('../models/blogModel')

const Blog = new blogModel()
exports.getBlogs = async (req,res)=>{

    const responce = await Blog.getBlogs().then(result=>result).catch((err)=>console.log(err))
    res.json(responce);
    

}

exports.setBlog = async(req,res)=>{

    const responce = await  Blog.addBlog(req.body).then((result)=>{
        console.log(result)
        res.send("Blog Added Successfully")
    }).catch((err)=>{
        res.send("Error Occured")
    })

}