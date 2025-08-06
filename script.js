// Company: Skillcraft Technology
// Project: Responsive Landing Page Internship Task
// Author: [Your Name]




window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
