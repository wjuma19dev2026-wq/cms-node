import Post from '../../models/Post.js';

export const posts = async (req, res, next) => {
  res.render('pages/admin/posts', {
    // Properties
    title: 'all posts',

    // Methods
  });
};

export const create = async (req, res, next) => {
  res.render('pages/admin/posts/create', {
    // Properties
    title: 'create post',

    // Methods
  });
};

export const addPost = async (req, res, next) => {
  let allowComments = true;
  if (req.body.allowComments) {
    allowComments = true;
  } else {
    allowComments = false;
  }

  try {
    const post = new Post({ ...req.body, allowComments });
    await post.save();
    res.redirect('/admin/posts');
  } catch (err) {
    console.log('Hubo un error al guardar el post: ', err);
  }
};
