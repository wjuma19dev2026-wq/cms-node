/** @ts-check */

/**
 * @param  {import('express').Request} req
 * @param  {import('express').Response} res
 * @param  {import('express').NextFunction} next
 * @return {() => void}
 */
export const all = async (req, res, next) => {
  res.locals.layout = 'admin';
  next();
};

export const admin = async (req, res, next) => {
  res.render('pages/admin/index', {
    // Properties
    title: 'admin',

    // Methods
  });
};
