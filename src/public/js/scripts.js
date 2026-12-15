const buttons = document.querySelectorAll('button');

for (button of buttons) {
  if (button.getAttribute('id') === 'btn-login') {
    goTo(button, '/login');
  }

  if (button.getAttribute('id') === 'btn-register') {
    goTo(button, '/register');
  }

  if (button.getAttribute('id') === 'create-post') {
    goTo(button, '/admin/posts/create');
  }
}

function goTo(button, url) {
  button.addEventListener('click', () => {
    window.location.href = url;
  });
}
