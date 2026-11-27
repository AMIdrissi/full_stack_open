import _ from 'lodash';

const dummy = (blogs) => {
  return 1;
};

const totalLikes = (blogs) => {
  const sum = (sum, blog) => {
    return sum + blog.likes;
  };

  return blogs.reduce(sum, 0);
};

const favoriteBlog = (blogs) => {
  const max = (currMax, blog) => {
    return currMax < blog.likes ? blog.likes : currMax;
  };

  const highestLikes = blogs.reduce(max, 0);
  return blogs.find((blog) => blog.likes === highestLikes);
};

const mostBlogs = (blogs) => {
  const getAuthor = (blog) => {
    return blog.author;
  };

  const blogsPerAuthor = _.countBy(blogs, getAuthor);
  const NumsOfBlogs = Object.values(blogsPerAuthor);
  const listOfBlogsPerAuthor = Object.keys(blogsPerAuthor).map(
    (author, index) => {
      return { author: author, blogs: NumsOfBlogs[index] };
    },
  );
  return _.maxBy(listOfBlogsPerAuthor, (entry) => entry.blogs);
};

const mostLikes = (blogs) => {
  const mostLikedBlog = _.maxBy(blogs, (blog) => blog.likes);
  return (
    mostLikedBlog && {
      author: mostLikedBlog.author,
      likes: mostLikedBlog.likes,
    }
  );
};

export default { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes };
