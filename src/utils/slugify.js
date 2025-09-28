import slugifyPkg from 'slugify';
const slugify = slugifyPkg.default || slugifyPkg;

export const createSlug = (title) => {
  return slugify(title, { lower: true, strict: true }); // strict removes special chars
};
