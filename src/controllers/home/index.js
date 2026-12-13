export const home = (req, res) => {
  res.render('pages/home/index', {
    title: 'Inicio',
  });
};

export const login = (req, res) => {
  res.render('pages/home/login', {
    title: 'Login',
  });
};

export const register = (req, res) => {
  res.render('pages/home/register', {
    title: 'Registro',
  });
};
