import assert from 'node:assert';
import { test, describe, beforeEach, after } from 'node:test';
import supertest from 'supertest';
import app from '../app.js';
import Blog from '../models/blog.js';
import mongoose from 'mongoose';
import User from '../models/user.js';

const api = supertest(app);

const blogs = [
  {
    title: 'A roll',
    author: 'Me',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    likes: 5,
  },
  {
    title: 'Top text',
    author: 'Me',
    url: 'https://i.imgflip.com/80tpyz.jpg',
    likes: 3,
  },
];

const users = [
  {
    username: 'AMIdrissi',
    name: 'AMIdrissi',
    password: '0000',
  },
  {
    username: 'Asahi-san',
    name: 'Asahi-san',
    password: 'helloworld',
  },
];

const getToken = async () => {
  const userCreds = {
    username: users[0].username,
    password: users[0].password,
  };

  const loginResp = await api.post('/api/login').send(userCreds);

  return loginResp.body.token;
};

describe('blog list api ', () => {
  beforeEach(async () => {
    await Blog.deleteMany({});
    await Blog.insertMany(blogs);
    await User.deleteMany({});
  });

  test('get all available blogs', async () => {
    const response = await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-type', /application\/json/);

    assert.strictEqual(response.body.length, blogs.length);

    const titles = response.body.map((blog) => blog.title);
    assert(titles.includes('A roll'));
  });

  test('id is the unique identifier for blogs', async () => {
    const blogs = await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-type', /application\/json/);
    const blog = blogs.body[0];

    const blogById = await Blog.findById(blog.id);

    assert(blogById !== undefined);
  });

  test.only('creating a blog adds it to the list of blogs', async () => {
    const newBlogObject = {
      title: 'New blog',
      author: 'AMIdrissi',
      url: 'https://www.google.com',
      likes: 0,
    };
    await api.post('/api/users').send(users[0]);
    const token = await getToken();

    const beforeBlogs = await api.get('/api/blogs');
    const newBlog = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlogObject)
      .expect(201)
      .expect('Content-type', /application\/json/);
    const afterBlogs = await api.get('/api/blogs');

    assert.strictEqual(afterBlogs.body.length, beforeBlogs.body.length + 1);

    const blogById = await Blog.findById(newBlog.body.id);
    assert(blogById !== null);
  });

  test.only('creating a blog as an unauthenticated user fails with code 401', async () => {
    const newBlogObject = {
      title: 'New blog',
      author: 'AMIdrissi',
      url: 'https://www.google.com',
      likes: 0,
    };

    const beforeBlogs = await api.get('/api/blogs');
    const response = await api
      .post('/api/blogs')
      .send(newBlogObject)
      .expect(401)
      .expect('Content-type', /application\/json/);
    const afterBlogs = await api.get('/api/blogs');

    assert.strictEqual(afterBlogs.body.length, beforeBlogs.body.length);
    assert(response.body.error);
  });

  test.only('creating a blog without a likes property adds it to the list of blogs with a likes value equal to 0', async () => {
    const newBlogObject = {
      title: 'New blog',
      author: 'AMIdrissi',
      url: 'https://www.google.com',
    };
    await api.post('/api/users').send(users[0]);
    const token = await getToken();

    const newBlog = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlogObject)
      .expect(201)
      .expect('Content-type', /application\/json/);

    assert.strictEqual(newBlog.body.likes, 0);
  });

  test.only('creating a blog without a title or url property will result in an error', async () => {
    const newBadBlogObject = {
      author: 'AMIdrissi',
    };
    await api.post('/api/users').send(users[0]);
    const token = await getToken();

    const badBlog = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBadBlogObject)
      .expect(400);

    assert(badBlog.body.error !== undefined);
  });

  test('deleting a blog by its id', async () => {
    const beforeBlogs = await api.get('/api/blogs');
    const blogToDelete = beforeBlogs.body[0];

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .expect(204);
    const afterBlogs = await api.get('/api/blogs');

    assert.strictEqual(afterBlogs.body.length, beforeBlogs.body.length - 1);

    const newBlogIds = afterBlogs.body.map((blog) => blog.id);
    assert(!newBlogIds.includes(blogToDelete.id));
  });

  test('updating an existing blog returns that updated blog', async () => {
    const beforeBlogs = await api.get('/api/blogs');
    const blogToUpdate = beforeBlogs.body[0];

    const updatedBlog = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ likes: 100 })
      .expect(200)
      .expect('Content-type', /application\/json/);
    const afterBlogs = await api.get('/api/blogs');

    assert.deepStrictEqual(updatedBlog.body, { ...blogToUpdate, likes: 100 });
    assert.strictEqual(afterBlogs.body.length, beforeBlogs.body.length);
  });

  test('updating a non existing blog returns 404 error code', async () => {
    const nonExistingId = '6b01f3b5fde8777cbef01eda';
    const response = await api
      .put(`/api/blogs/${nonExistingId}`)
      .send({ likes: 100 })
      .expect(404)
      .expect('Content-type', /application\/json/);

    assert(response.body.error !== undefined);
  });
});

describe('users api ', () => {
  beforeEach(async () => {
    await User.deleteMany({});
    await User.insertMany(users);
  });

  test('An invalid user is not added to the DB and shour return errorCode 400', async () => {
    const beforeUsers = await api.get('/api/users');
    const invalidUser = {
      username: 'I',
      name: 'I',
      password: '0',
    };
    const response = await api
      .post('/api/users')
      .send(invalidUser)
      .expect(400)
      .expect('Content-type', /application\/json/);
    assert(response.body.error);

    const afterUsers = await api.get('/api/users');
    assert.strictEqual(afterUsers.body.length, beforeUsers.body.length);
  });
});

after(async () => {
  await mongoose.connection.close();
});
