try {
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  if (saved === 'light') {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  } else {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }
} catch {
  // Ignore storage restrictions
}
