import User from '../models/user.js';
import logger from './logger.js';
import jwt from 'jsonwebtoken';

const errorHandler = (error, request, response, next) => {
  logger.error(error);

  if (error.name === 'ValidationError') {
    response.status(400).json({ error: error.message });
  }
  if (error.name === 'MongoServerError' && error.message.includes('E1100')) {
    response.status(400).json({ error: 'Duplicated key property' });
  }
  if (error.name === 'JsonWebTokenError') {
    response.status(401).json({ error: 'Invalid token' });
  }

  next(error);
};

const tokenExtractor = (request, response, next) => {
  const authorization = request.headers.authorization;

  if (authorization && authorization.startsWith('Bearer')) {
    request.token = authorization.replace('Bearer ', '');
  } else {
    request.token = null;
  }
  next();
};

const userExtractor = async (request, response, next) => {
  const decodedToken = jwt.verify(request.token, process.env.SECRET);

  if (!decodedToken.id) {
    request.user = null;
    return response.status(401).json({ error: 'Invalid token' });
  }

  const user = await User.findById(decodedToken.id);
  if (!user) {
    request.user = null;
    return response.status(400).json({ error: 'Invalid user id' });
  }

  request.user = user;
  next();
};

export default { errorHandler, tokenExtractor, userExtractor };
