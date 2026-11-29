import express from 'express';
import Blog from '../models/blog.js';
import customMiddlewares from '../utils/middleware.js';

const router = express.Router();

router.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user');
  response.json(blogs);
});

router.post('/', customMiddlewares.userExtractor, async (request, response) => {
  const user = request.user;

  const blog = new Blog({ ...request.body, user: user.id });
  const savedBlog = await blog.save();

  user.blogs = user.blogs.concat(savedBlog.id);
  await user.save();

  response.status(201).json(savedBlog);
});

router.delete(
  '/:id',
  customMiddlewares.userExtractor,
  async (request, response) => {
    const userIdentity = request.user;

    const blogToDelete = await Blog.findById(request.params.id);
    if (!blogToDelete) {
      return response.status(404).json({ error: 'Blog not found' });
    }

    if (blogToDelete.user.toString() !== userIdentity.id.toString()) {
      return response.status(401).json({ error: 'Unauthorized operation' });
    }

    await blogToDelete.deleteOne();

    response.status(204).end();
  },
);

router.put('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id);

  if (blog === null) {
    response.status(404).json({ error: 'blog not found' });
  }

  blog.likes = request.body.likes;

  const updatedBlog = await blog.save();
  response.status(200).json(updatedBlog);
});

export default router;
