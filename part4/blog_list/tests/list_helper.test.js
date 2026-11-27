import { test, describe } from 'node:test';
import assert from 'node:assert';
import listHelper from '../utils/list_helper.js';

describe('dummy test unit', () => {
  test('dummy returns 1', () => {
    const blogs = [];

    const result = listHelper.dummy(blogs);
    assert.strictEqual(result, 1);
  });
});

describe('total likes', () => {
  test('of empty list is 0', () => {
    const noBlogs = [];
    const result = listHelper.totalLikes(noBlogs);

    assert.strictEqual(result, 0);
  });

  test('when list has one blog equals the likes of that', () => {
    const listWithOneBlog = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
        likes: 5,
        __v: 0,
      },
    ];

    const result = listHelper.totalLikes(listWithOneBlog);

    assert.strictEqual(result, 5);
  });

  test('of a bigger list is equal to that', () => {
    const blogs = [
      {
        _id: '1',
        title: 'A roll',
        author: 'Me',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        likes: 5,
        __v: 0,
      },
      {
        _id: '2',
        title: 'Top text',
        author: 'Me',
        url: 'https://i.imgflip.com/80tpyz.jpg',
        likes: 3,
        __v: 0,
      },
      {
        _id: '3',
        title: 'USB cat',
        author: 'Ninnos3112',
        url: 'https://media1.tenor.com/m/_nPLeSAGQXkAAAAd/usb-cat.gif',
        likes: 10,
        __v: 0,
      },
    ];
    const result = listHelper.totalLikes(blogs);

    assert.strictEqual(result, 18);
  });
});

describe('favourite blog', () => {
  test('in an empty list is undefined', () => {
    const noBlogs = [];

    const result = listHelper.favoriteBlog(noBlogs);
    assert.strictEqual(result, undefined);
  });

  test('in a list with one blog is that same blog', () => {
    const listWithOneBlog = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
        likes: 5,
        __v: 0,
      },
    ];

    const result = listHelper.favoriteBlog(listWithOneBlog);
    assert.deepStrictEqual(result, listWithOneBlog[0]);
  });

  test('in a list with multiple blogs return one with highest likes', () => {
    const blogs = [
      {
        _id: '1',
        title: 'A roll',
        author: 'Me',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        likes: 5,
        __v: 0,
      },
      {
        _id: '2',
        title: 'Top text',
        author: 'Me',
        url: 'https://i.imgflip.com/80tpyz.jpg',
        likes: 3,
        __v: 0,
      },
      {
        _id: '3',
        title: 'USB cat',
        author: 'Ninnos3112',
        url: 'https://media1.tenor.com/m/_nPLeSAGQXkAAAAd/usb-cat.gif',
        likes: 10,
        __v: 0,
      },
      {
        _id: '4',
        title: 'Google',
        author: 'Google',
        url: 'https://www.google.com/',
        likes: 10,
        __v: 0,
      },
    ];

    const result = listHelper.favoriteBlog(blogs);
    assert.deepStrictEqual(result, blogs[2]);
  });
});

describe('most blogs', () => {
  test('with empty list', () => {
    const blogs = [];

    const result = listHelper.mostBlogs(blogs);
    assert.strictEqual(result, undefined);
  });

  test('in a list with one blog would return the author of that blog', () => {
    const listWithOneBlog = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
        likes: 5,
        __v: 0,
      },
    ];

    const result = listHelper.mostBlogs(listWithOneBlog);
    assert.deepStrictEqual(result, { author: 'Edsger W. Dijkstra', blogs: 1 });
  });

  test('in a list with multiple blogs return author with highest amount of blogs', () => {
    const blogs = [
      {
        _id: '1',
        title: 'A roll',
        author: 'Me',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        likes: 5,
        __v: 0,
      },
      {
        _id: '2',
        title: 'Top text',
        author: 'Me',
        url: 'https://i.imgflip.com/80tpyz.jpg',
        likes: 3,
        __v: 0,
      },
      {
        _id: '3',
        title: 'USB cat',
        author: 'Ninnos3112',
        url: 'https://media1.tenor.com/m/_nPLeSAGQXkAAAAd/usb-cat.gif',
        likes: 10,
        __v: 0,
      },
      {
        _id: '4',
        title: 'Google',
        author: 'Google',
        url: 'https://www.google.com/',
        likes: 10,
        __v: 0,
      },
    ];

    const result = listHelper.mostBlogs(blogs);
    assert.deepStrictEqual(result, { author: 'Me', blogs: 2 });
  });
});

describe('most likes', () => {
  test('with empty list', () => {
    const blogs = [];

    const result = listHelper.mostLikes(blogs);
    assert.strictEqual(result, undefined);
  });

  test('in a list with one blog would return the author of that blog', () => {
    const listWithOneBlog = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
        likes: 5,
        __v: 0,
      },
    ];

    const result = listHelper.mostLikes(listWithOneBlog);
    assert.deepStrictEqual(result, { author: 'Edsger W. Dijkstra', likes: 5 });
  });

  test('in a list with multiple blogs return author who has the highest amount of likes in a blog', () => {
    const blogs = [
      {
        _id: '1',
        title: 'A roll',
        author: 'Me',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        likes: 5,
        __v: 0,
      },
      {
        _id: '2',
        title: 'Top text',
        author: 'Me',
        url: 'https://i.imgflip.com/80tpyz.jpg',
        likes: 3,
        __v: 0,
      },
      {
        _id: '3',
        title: 'USB cat',
        author: 'Ninnos3112',
        url: 'https://media1.tenor.com/m/_nPLeSAGQXkAAAAd/usb-cat.gif',
        likes: 10,
        __v: 0,
      },
      {
        _id: '4',
        title: 'Google',
        author: 'Google',
        url: 'https://www.google.com/',
        likes: 10,
        __v: 0,
      },
    ];

    const result = listHelper.mostLikes(blogs);
    assert.deepStrictEqual(result, { author: 'Ninnos3112', likes: 10 });
  });
});
