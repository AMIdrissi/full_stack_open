import logger from './logger.js';

const errorHandler = (error, request, response, next) => {
  logger.error(error);

  if (error.name === 'ValidationError') {
    response.status(400).json({ 'error':error.message });
  } if (error.name === 'JsonWebTokenError') {
    response.status(401).json({ 'error':'Invalid token' });
  }

  next(error);
};

export default { errorHandler };