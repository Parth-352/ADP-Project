/**
 * FarmDirect - Farmer Dashboard Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Sidebar Mobile Toggle ---
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  function toggleSidebar() {
    sidebar.classList.toggle('show');
    sidebarOverlay.classList.toggle('show');
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', toggleSidebar);
  }

  if (sidebarClose) {
    sidebarClose.addEventListener('click', toggleSidebar);
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
  }


  // --- Tab Switching Logic ---
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-tab]');
  const tabPanes = document.querySelectorAll('.dashboard-content .tab-pane');
  const pageTitle = document.getElementById('pageTitle');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const targetTabId = item.getAttribute('data-tab');
      const targetPane = document.getElementById(targetTabId);

      // If the target pane doesn't exist on this page (e.g. we are on Orders page), let normal navigation happen
      if (!targetPane) {
        return;
      }

      e.preventDefault();
      
      // Close sidebar on mobile after clicking a link
      if (window.innerWidth < 992 && sidebar.classList.contains('show')) {
        toggleSidebar();
      }

      // Remove active class from all nav items
      navItems.forEach(nav => nav.classList.remove('active'));
      
      // Add active class to clicked item
      item.classList.add('active');

      // Update Page Title based on the clicked item text
      if (pageTitle) {
        // Remove icon text if present and keep only the actual text
        pageTitle.textContent = item.textContent.trim();
      }

      // Hide all tab panes
      tabPanes.forEach(pane => {
        pane.style.display = 'none';
        pane.classList.remove('active');
      });

      // Show target tab pane
      targetPane.style.display = 'block';
      // Small timeout to allow display:block to apply before adding active class (if we want fade animations later)
      setTimeout(() => targetPane.classList.add('active'), 10);
    });
  });

  // --- Initial Tab Selection based on URL Parameter ---
  const urlParams = new URLSearchParams(window.location.search);
  const tabParam = urlParams.get('tab');
  if (tabParam) {
    const tabToClick = document.querySelector(`.sidebar-nav .nav-item[data-tab="${tabParam}"]`);
    if (tabToClick) {
      tabToClick.click();
    }
  }

  // Remove anti-flicker style after initialization to prevent conflicts with future tab clicks
  const antiFlicker = document.getElementById('anti-flicker-style');
  if (antiFlicker) {
    setTimeout(() => antiFlicker.remove(), 50);
  }

  // --- Profile Form Submission Mock ---
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic button loading state mock
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Saving...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="bi bi-check2"></i> Saved Successfully';
        submitBtn.classList.remove('btn-accent');
        submitBtn.classList.add('btn-success');
        
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.classList.add('btn-accent');
          submitBtn.classList.remove('btn-success');
          submitBtn.disabled = false;
        }, 2000);
      }, 800);
    });
  }

});
