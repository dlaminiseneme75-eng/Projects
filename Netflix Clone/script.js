// script.js (add this to the bottom of your file)

// Handle "Play" button on hero
const playBtn = document.querySelector('.hero-cta .btn.primary');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    openVideoPlayer();
  });
}

// Create video overlay
function openVideoPlayer() {
  // Create overlay container
  const overlay = document.createElement('div');
  overlay.className = 'video-overlay';

  // Inner content
  overlay.innerHTML = `
    <div class="video-content">
      <video controls autoplay>
        <source src="Intro.mp4" type="video/mp4">
      </video>
      <button class="btn close-btn">×</button>
    </div>
  `;

  document.body.appendChild(overlay);

  // Close button handler
  overlay.querySelector('.close-btn').addEventListener('click', () => {
    overlay.remove();
  });
}

// Attach click events to posters
document.querySelectorAll('.poster img').forEach(img => {
  img.addEventListener('click', () => {
    openVideoPlayer();
  });
});
