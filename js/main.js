/* ============================================
   FarmDirect — Main JavaScript
   ============================================ */

// ============================================
// DYNAMIC NAVBAR LOADING
// ============================================
async function loadNavbar() {
  const placeholder = document.getElementById('navbar-placeholder');
  if (!placeholder) return;

  try {
    const response = await fetch('components/navbar.html');
    if (!response.ok) throw new Error('Network response was not ok');
    const html = await response.text();
    placeholder.innerHTML = html;

    // Set active link based on current URL
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksList = document.querySelectorAll('.navbar-nav .nav-link');
    navLinksList.forEach(link => {
      // Remove active from all
      link.classList.remove('active');
      // If href matches current path, add active
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      }
    });

    // Initialize navbar scripts
    initNavbarScripts();

  } catch (error) {
    console.error('Error loading navbar:', error);
  }
}

function initNavbarScripts() {
  // --- Navbar scroll effect ---
  const navbar = document.getElementById('mainNavbar');
  if (navbar) {
    // Check initial scroll position
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ============================================
  // Language Toggle — Google Translate
  // ============================================
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.classList.add('notranslate');
    const isMarathiCookie = document.cookie.includes('googtrans=/en/mr');
    let currentLang = isMarathiCookie ? 'mr' : 'en';
    langToggle.textContent = currentLang === 'mr' ? 'English' : 'मराठी';

    langToggle.addEventListener('click', () => {
      if (currentLang === 'en') {
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
          combo.value = 'mr';
          combo.dispatchEvent(new Event('change'));
          currentLang = 'mr';
          langToggle.textContent = 'English';
        } else {
          document.cookie = 'googtrans=/en/mr; path=/;';
          window.location.reload();
        }
      } else {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname + ';';
        sessionStorage.clear();
        window.location.reload();
      }
    });
  }

  // --- Close mobile navbar on link click ---
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navCollapse = document.getElementById('navbarNav');
  if (navCollapse) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }
}

// Load navbar when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  loadNavbar();
  
  // --- Hero Slideshow Auto-Cycle (Index Page) ---
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      heroSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add('active');
    }, 5000);
  }

  // --- Scroll-triggered fade-up animations ---
  const fadeElements = document.querySelectorAll('.fade-up');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeElements.forEach(el => fadeObserver.observe(el));
});

// ============================================
// Hide Google Translate default UI
// ============================================
function hideGoogleTranslateUI() {
  const observer = new MutationObserver(() => {
    const bannerFrame = document.querySelector('.goog-te-banner-frame');
    if (bannerFrame) {
      bannerFrame.style.display = 'none';
    }
    document.body.style.top = '0px';
  });

  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ['style', 'class'],
    childList: true,
    subtree: false
  });
}
hideGoogleTranslateUI();

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ============================================
// BROWSE PRODUCE PAGE LOGIC
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Check if we are on the browse page
  const produceGrid = document.getElementById('produceGrid');
  if (!produceGrid) return;

  const searchInput = document.getElementById('produceSearch');
  const categoryCheckboxes = document.querySelectorAll('.filter-category');
  const districtSelect = document.getElementById('districtSelect');
  const gradeCheckboxes = document.querySelectorAll('.filter-grade');
  const organicToggle = document.getElementById('organicToggle');
  const priceRange = document.getElementById('priceRange');
  const priceDisplay = document.getElementById('priceDisplay');
  const sortSelect = document.getElementById('sortSelect');
  const clearFiltersBtn = document.getElementById('clearFilters');
  const resultCountDisplay = document.getElementById('resultCount');
  const noResultsMsg = document.getElementById('noResults');

  // All produce items in the DOM
  const produceItems = Array.from(document.querySelectorAll('.produce-item'));

  // Update price display when slider moves
  if (priceRange && priceDisplay) {
    priceRange.addEventListener('input', (e) => {
      priceDisplay.textContent = '₹' + e.target.value;
      applyFilters();
    });
  }

  // Add event listeners to all filter inputs
  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (districtSelect) districtSelect.addEventListener('change', applyFilters);
  if (organicToggle) organicToggle.addEventListener('change', applyFilters);
  categoryCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));
  gradeCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));
  
  if (sortSelect) sortSelect.addEventListener('change', sortItems);

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      // Reset text input
      if (searchInput) searchInput.value = '';
      // Reset select
      if (districtSelect) districtSelect.value = 'all';
      // Reset checkboxes/toggles
      categoryCheckboxes.forEach(cb => cb.checked = false);
      gradeCheckboxes.forEach(cb => cb.checked = false);
      if (organicToggle) organicToggle.checked = false;
      // Reset range
      if (priceRange && priceDisplay) {
        priceRange.value = 500;
        priceDisplay.textContent = '₹500';
      }
      // Reset sort
      if (sortSelect) sortSelect.value = 'newest';
      
      applyFilters();
      sortItems();
    });
  }

  // Core Filtering Function
  function applyFilters() {
    // 1. Get filter values
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    
    // Get checked categories
    const selectedCategories = Array.from(categoryCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);
    
    const selectedDistrict = districtSelect ? districtSelect.value : 'all';
    
    // Get checked grades
    const selectedGrades = Array.from(gradeCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);
    
    const requireOrganic = organicToggle ? organicToggle.checked : false;
    const maxPrice = priceRange ? parseInt(priceRange.value) : 9999;

    let visibleCount = 0;

    // 2. Loop through items and toggle visibility
    produceItems.forEach(item => {
      // Extract data attributes
      const name = item.getAttribute('data-name').toLowerCase();
      const farmer = item.getAttribute('data-farmer').toLowerCase();
      const district = item.getAttribute('data-district');
      const category = item.getAttribute('data-category');
      const grade = item.getAttribute('data-grade');
      const isOrganic = item.getAttribute('data-organic') === 'true';
      const price = parseInt(item.getAttribute('data-price'));

      // Check conditions
      const matchesSearch = name.includes(searchTerm) || farmer.includes(searchTerm) || district.toLowerCase().includes(searchTerm);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(category);
      const matchesDistrict = selectedDistrict === 'all' || district === selectedDistrict;
      const matchesGrade = selectedGrades.length === 0 || selectedGrades.includes(grade);
      const matchesOrganic = !requireOrganic || isOrganic;
      const matchesPrice = price <= maxPrice;

      // Determine visibility
      if (matchesSearch && matchesCategory && matchesDistrict && matchesGrade && matchesOrganic && matchesPrice) {
        item.style.display = ''; // Show
        item.classList.add('is-visible');
        visibleCount++;
      } else {
        item.style.display = 'none'; // Hide
        item.classList.remove('is-visible');
      }
    });

    // 3. Update UI states
    if (resultCountDisplay) resultCountDisplay.textContent = visibleCount;
    
    if (noResultsMsg) {
      if (visibleCount === 0) {
        noResultsMsg.classList.remove('d-none');
      } else {
        noResultsMsg.classList.add('d-none');
      }
    }
  }

  // Core Sorting Function
  function sortItems() {
    if (!sortSelect) return;
    
    const sortValue = sortSelect.value;
    
    // Sort the array of DOM elements
    produceItems.sort((a, b) => {
      if (sortValue === 'price-low') {
        return parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price'));
      } else if (sortValue === 'price-high') {
        return parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price'));
      } else if (sortValue === 'rating') {
        return parseFloat(b.getAttribute('data-rating')) - parseFloat(a.getAttribute('data-rating'));
      } else if (sortValue === 'newest') {
        // Sort by date (descending)
        const dateA = new Date(a.getAttribute('data-date')).getTime();
        const dateB = new Date(b.getAttribute('data-date')).getTime();
        return dateB - dateA;
      }
      return 0;
    });

    // Re-append to grid in new order (this moves them in the DOM)
    produceItems.forEach(item => {
      produceGrid.appendChild(item);
    });
    
    // Make sure 'noResults' stays at the very end
    if (noResultsMsg) {
      produceGrid.appendChild(noResultsMsg);
    }
  }

  // Initialize sorting and filtering on load
  produceItems.forEach(item => item.classList.add('is-visible')); // mark all initially visible
  applyFilters();
  sortItems();
});

// ============================================
// Modal Population Logic
// ============================================
window.openDetailsModal = function(btnElement) {
  // Find the closest produce card wrapper
  const produceItem = btnElement.closest('.produce-item');
  if (!produceItem) return;

  // Extract data from DOM
  const name = produceItem.getAttribute('data-name');
  const price = produceItem.getAttribute('data-price');
  const farmer = produceItem.getAttribute('data-farmer');
  const district = produceItem.getAttribute('data-district');
  const rating = produceItem.getAttribute('data-rating');
  const grade = produceItem.getAttribute('data-grade');
  const isOrganic = produceItem.getAttribute('data-organic') === 'true';
  const dateStr = produceItem.getAttribute('data-date');
  
  // Extract info inside the card
  const imgSrc = produceItem.querySelector('.pcard__img img').src;
  const metaSpans = produceItem.querySelectorAll('.pcard__meta span');
  const qtyText = metaSpans.length ? metaSpans[0].textContent.trim() : '—';

  // Populate Modal
  document.getElementById('modalImage').src = imgSrc;
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalPrice').innerHTML = `₹${price} <span class="fs-6 text-muted fw-normal">/kg</span>`;
  document.getElementById('modalFarmerName').textContent = farmer;
  document.getElementById('modalDistrict').textContent = district;
  document.getElementById('modalRating').textContent = rating;
  document.getElementById('modalQuantity').textContent = qtyText;
  
  // Format Date
  const dateObj = new Date(dateStr);
  const formattedDate = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  document.getElementById('modalDate').textContent = formattedDate;

  // Setup Grade Badge
  const gradeBadge = document.getElementById('modalGradeBadge');
  gradeBadge.className = 'position-absolute top-0 end-0 m-3 badge fs-5 shadow'; // reset
  if (grade === 'A') {
    gradeBadge.classList.add('bg-success');
    gradeBadge.textContent = 'Grade A';
  } else if (grade === 'B') {
    gradeBadge.classList.add('bg-warning', 'text-dark');
    gradeBadge.textContent = 'Grade B';
  } else {
    gradeBadge.classList.add('bg-danger');
    gradeBadge.textContent = 'Grade C';
  }

  // Setup Organic Badge
  const organicBadge = document.getElementById('modalOrganicBadge');
  if (isOrganic) {
    organicBadge.classList.remove('d-none');
  } else {
    organicBadge.classList.add('d-none');
  }

  // Generate mock grade options for the modal
  const gradeOptionsContainer = document.getElementById('modalGradeOptions');
  let gradeHtml = '';
  if (grade === 'A') {
    gradeHtml = `
      <span class="badge border border-success text-success bg-success-subtle px-3 py-2">Grade A: ₹${price}/kg</span>
      <span class="badge border border-secondary text-secondary px-3 py-2 opacity-50">Grade B: Sold Out</span>
    `;
  } else if (grade === 'B') {
    gradeHtml = `
      <span class="badge border border-secondary text-secondary px-3 py-2 opacity-50">Grade A: Sold Out</span>
      <span class="badge border border-warning text-dark bg-warning-subtle px-3 py-2">Grade B: ₹${price}/kg</span>
    `;
  } else {
    gradeHtml = `
      <span class="badge border border-danger text-danger bg-danger-subtle px-3 py-2">Grade C: ₹${price}/kg</span>
    `;
  }
  gradeOptionsContainer.innerHTML = gradeHtml;

  // Open the Bootstrap modal
  const modal = new bootstrap.Modal(document.getElementById('produceDetailModal'));
  modal.show();
};
