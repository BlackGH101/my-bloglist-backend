const blogsRouter = require('express').Router()
const Blog = require('../models/blogDB')
const User = require('../models/userDB')
const jwt = require('jsonwebtoken')
const middleware = require('../utils/middleware')



blogsRouter.get('/', middleware.userExtractor, async (request, response) => {
    const allBlogs = await Blog.find({user: request.user._id}).populate('user', {username: 1, name: 1})
    response.json(allBlogs)
})

blogsRouter.post('/', middleware.userExtractor, async (request, response) => {
    const body = request.body
    const user = request.user

    const blog = new Blog({
        ...body,
        user: user._id
    })

    const savedBlog = await blog.save()
    user.blogs = (user.blogs || []).concat(savedBlog._id)
    await user.save()
    response.status(201).json(savedBlog)
})


blogsRouter.delete('/:id', middleware.userExtractor, async (request, response) => {
    const user = request.user

    const blog = await Blog.findById(request.params.id)
    if(!blog){
       return response.status(404).json({
            error: 'Blog not found'
        })
    }
    if(blog.user.toString() !== user._id.toString()){
        return response.status(403).json({
            error: 'Only creator can delete this blog'
        })
    }

    await Blog.findByIdAndDelete(request.params.id)
    response.status(204).end()
})


blogsRouter.put('/:id', middleware.userExtractor, async (request, response) => {
    const {title, authur, url, likes} = request.body
    
      const user = request.user

      const blogToUpdate = await Blog.findById(request.params.id)
      if(!blogToUpdate){
        response.status(400).json({
            error: 'Resource does not exist'
        })
      }

      if(blogToUpdate.user.toString() !== user._id.toString()){
        return response.status(403).json({
            error: 'Only creator can update this blog'
        })
    }

        blogToUpdate.title = title,
        blogToUpdate.authur = authur,
        blogToUpdate.url = url,
        blogToUpdate.likes = likes

        const updatedBlog =  await blogToUpdate.save()
        response.json(updatedBlog)
      
})

module.exports = blogsRouter
