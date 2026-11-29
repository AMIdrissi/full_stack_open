import express from 'express';
import config from './utils/config.js';
import mongoose from 'mongoose';
import blogController from './controllers/blogs.js';
import customMiddlewares from './utils/middleware.js';
import userRouter from './controllers/users.js';
import loginRouter from './controllers/login.js';

const app = express();
app.use(express.json());

const mongoUrl = config.MONGODB_URI;
mongoose.connect(mongoUrl, { family: 4 }).then(() => {console.log('connected', mongoUrl);
});

app.use(customMiddlewares.tokenExtractor);

app.use('/api/blogs', blogController);
app.use('/api/users', userRouter);
app.use('/api/login', loginRouter);

app.use(customMiddlewares.errorHandler);

export default app;
