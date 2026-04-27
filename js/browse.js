/* ============================================
   BROWSE PRODUCE — Category Chip + Slideshow
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  // --- Hero Slideshow ---
  const slides = document.querySelectorAll('.browse-hero__slide');
  if (slides.length > 1) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 5000); // Change slide every 5 seconds
  }

  const catChips = document.querySelectorAll('.cat-chip');
  if (!catChips.length) return;

  catChips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Toggle active state
      catChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      
      const cat = chip.getAttribute('data-cat');
      const items = document.querySelectorAll('.produce-item');
      let count = 0;

      items.forEach(item => {
        if (cat === 'all' || item.getAttribute('data-category') === cat) {
          item.style.display = '';
          count++;
        } else {
          item.style.display = 'none';
        }
      });

      // Update count
      const rc = document.getElementById('resultCount');
      if (rc) rc.textContent = count;

      // Show/hide no results
      const nr = document.getElementById('noResults');
      if (nr) {
        if (count === 0) nr.classList.remove('d-none');
        else nr.classList.add('d-none');
      }
    });
  });

  // Update price range gradient on input
  const priceRange = document.getElementById('priceRange');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      const pct = (priceRange.value / priceRange.max) * 100;
      priceRange.style.background = `linear-gradient(to right, #1B6B3A 0%, #1B6B3A ${pct}%, #e0ddd6 ${pct}%, #e0ddd6 100%)`;
    });
  }

  // Hero slideshow auto-cycle
  const slides = document.querySelectorAll('.browse-hero__slide');
  if (slides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5000);
  }
});
