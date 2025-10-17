const btn = document.getElementById('themeBtn');

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  btn.textContent = isDark ? '🌙 Dark Mode' : '🌞 Light Mode';
});
