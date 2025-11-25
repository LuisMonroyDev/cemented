// -[ Scripts for splash screen ]-


// Splash screen auto-disappear
window.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash'); // <- the 'splash' is the html id

  // Wait 3 seconds, then fade out
  setTimeout(() => {
    // Add fade-out effect
  splash.style.transition = 'opacity 1s ease, transform 1.5s ease, filter 1.5s ease';
  splash.style.opacity = '0';
  splash.style.transform = 'translateY(-00px) scale(0.95)';
  splash.style.filter = 'blur(10px)';



    // Remove from DOM after fade completes
    setTimeout(() => {
      splash.remove();
    }, 1000); // Match the transition duration (1s)
  }, 1000); // Show splash for 1  seconds


// -[                      ]-


  // -[ Generate gallery items ]-
  
  const galleryContainer = document.getElementById('gallery-container');
  const numberOfImages = 6; // Change this number for more/fewer items

  for (let i = 1; i <= numberOfImages; i++) {
      const item = document.createElement('div');
      item.className = 'gallery-item min-w-[300px] h-[400px] bg-gray-800  flex items-center justify-center';
      item.innerHTML = `<span class="text-gray-500 text-xl">Image ${i}</span>`;
      galleryContainer.appendChild(item);
  }


  const images = ['image1.jpg', 'image2.jpg', 'image3.jpg'];
  images.forEach((img, i) => {
      // Create item with actual image
  });
});
