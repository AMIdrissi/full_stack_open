import express from 'express';
import Blog from '../models/blog.js';
import User from '../models/user.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

const getAuthorizationFrom = request => {
  const authorization = request.headers.authorization;
  if (authorization && authorization.startsWith('Bearer')) {
    return authorization.replace('Bearer ', '');
  }
  return null;
};

router.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user');
  response.json(blogs);
});

router.post('/', async (request, response) => {

  const decodedToken = jwt.verify(getAuthorizationFrom(request), process.env.SECRET);

  if (!decodedToken.id) {
    return response.status(401).json({error, "Invalid token"})
  }

  const blog = new Blog({ ...request.body, user: user.id });
  const result = await blog.save();

  user.blogs = user.blogs.concat(result.id);
  await user.save();

  response.status(201).json(result);
});

router.delete('/:id', async (request, response) => {
  await Blog.findByIdAndDelete(request.params.id);

  response.status(204).end();
});

router.put('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id);

  console.log(blog);
  if (blog === null) {
    response.status(404).json({ error: 'blog not found' });
  }

  blog.likes = request.body.likes;

  const updatedBlog = await blog.save();
  response.status(200).json(updatedBlog);
});

export default router;
