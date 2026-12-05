import createHttpError from 'http-errors';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';
import { User } from '../models/user.js';

export const updateUserAvatar = async (req, res) => {
  const { file, user } = req;

  if (!file) {
    throw createHttpError(400, 'No file');
  }

  const uploadFile = await saveFileToCloudinary(file.buffer, user._id);

  const updateUser = await User.findOneAndUpdate(
    { _id: user._id },
    { avatar: uploadFile.secure_url },
    { returnDocument: 'after' },
  );

  res.status(200).json({ url: updateUser.avatar });
};
