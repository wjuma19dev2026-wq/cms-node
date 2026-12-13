export const home = (req, res) => {
  res.render('pages/home', {
    title: 'Inicio',
  });
};
export const login = (req, res) => {
  res.render('pages/login', {
    title: 'Login',
  });
};
export const register = (req, res) => {
  res.render('pages/register', {
    title: 'Registro',
  });
};
