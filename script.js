// Shared JS for APU Adventure Club site
// Progress bar animation
function setProgressBar(id, percent) {
  var bar = document.getElementById(id);
  if (bar) {
    bar.style.width = percent + '%';
    bar.innerText = percent + '%';
  }
}
// Example: setProgressBar('progress-ali', 80);

// Calendar interactivity placeholder
// (You can replace this with a real calendar plugin or Google Calendar embed)

// Navigation active link highlight and animation
window.addEventListener('DOMContentLoaded', function() {
  var navLinks = document.querySelectorAll('nav ul li a');
  var path = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(function(link) {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });
  // Navbar animation (already handled by CSS keyframes)
});

