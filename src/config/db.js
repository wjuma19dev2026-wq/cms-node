import mongoose from 'mongoose';

const {
  MONGODB_PROTOCOL,
  MONGODB_USER,
  MONGODB_PASSWORD,
  MONGODB_HOST,
  MONGODB_DB,
} = process.env;

const uri = `${MONGODB_PROTOCOL}://${MONGODB_USER}:${encodeURIComponent(MONGODB_PASSWORD)}@${MONGODB_HOST}/${MONGODB_DB}?retryWrites=true&w=majority`;

export const connection = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Mongo connected!');
  } catch (err) {
    console.log('Hubo un error: ', err);
  }
};
