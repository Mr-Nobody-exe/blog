import cloudinary from '../config/cloudinary.js';

export const uploadImage = async (filePath) => {
  // filePath: local temp path from multer
  const res = await cloudinary.uploader.upload(filePath, {
    folder: 'blogs',
    use_filename: true,
    unique_filename: false
  });
  return res.secure_url; // URL to store in DB
};
