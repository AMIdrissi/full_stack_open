import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const loginRouter = express.Router();

loginRouter.post('/', async (request, response) => {
  const { username, password } = request.body;

  const user = await User.findOne({ username });
  const passwordCheck =
    user === null ? false : await bcrypt.compare(password, user.password);

  if (!user || !passwordCheck) {
    return response.status(401).json({ error: 'user or password invalid' });
  }

  const tokenData = { username: user.username, id: user._id };
  const token = jwt.sign(
    tokenData,
    process.env.SECRET,
  );

  response.status(200).json({ token, username, name: user.name });
});

export default loginRouter;
