// Smooth scroll
document.querySelectorAll('.smooth-scroll').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Show/hide password
document.getElementById('toggleLogin').addEventListener('click', () => {
  const pwd = document.getElementById('loginPwd');
  pwd.type = pwd.type === 'password' ? 'text' : 'password';
});

// Registration validation
document.getElementById('regForm').addEventListener('submit', e => {
  const pwd1 = document.getElementById('regPwd').value;
  const pwd2 = document.getElementById('confirmPwd').value;
  const msg = document.getElementById('pwdMsg');
  if (pwd1 !== pwd2) {
    e.preventDefault();
    msg.textContent = 'Passwords do not match!';
  } else msg.textContent = '';
});
