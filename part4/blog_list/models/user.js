import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  blogs: [{ type: mongoose.Schema.ObjectId, ref: 'Blog' }],
  username: {
    type: String,
    required: true,
    unique: true,
    minLength: 3,
  },
  name: String,
  password: { type: String },
});

userSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id;
    delete returnedObject.__v;
    delete returnedObject._id;
    delete returnedObject.password;
  },
});

const User = mongoose.model('User', userSchema);

export default User;
