import express from 'express';
import bcrypt from 'bcrypt';
import User from '../models/user.js';

const userRouter = express.Router();

userRouter.post('/', async (request, response) => {
  const { username, name, password } = request.body;

  if (password.length < 3) {
    response.status(400).json({ 'error': 'Password must be at least 3 characters long' });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = new User({
    blogs: [],
    username,
    name,
    password: passwordHash
  });

  const savedUser = await newUser.save();

  response.status(201).json(savedUser);

});


userRouter.get('/', async (request, response) => {
  const users = await User.find({}).populate('blogs');
  response.status(200).json(users);
});

export default userRouter;