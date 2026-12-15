import mongoose from 'mongoose';

const { Schema } = mongoose;

const postSchema = new Schema(
  {
    user: {},
    title: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['public', 'private', 'draft'],
      default: 'public',
    },
    allowComments: {
      type: Boolean,
    },
    description: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.model('Post', postSchema);

export default Post;
