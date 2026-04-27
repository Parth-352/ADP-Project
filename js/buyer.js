/**
 * FarmDirect - Buyer Dashboard Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  const roleSelect = document.getElementById('buyerRoleSelect');
  const storedRole = localStorage.getItem('farmdirectBuyerRole') || 'hotel';

  if (roleSelect) {
    roleSelect.value = storedRole;
    applyBuyerRole(storedRole);
    roleSelect.addEventListener('change', () => {
      localStorage.setItem('farmdirectBuyerRole', roleSelect.value);
      applyBuyerRole(roleSelect.value);
    });
  } else {
    applyBuyerRole(storedRole);
  }

  initStandingOrders();
  initQuickReorder();
  initDemandSearch();
  initSupplierBoard();
  initDeliverySlots();
  initSavingsCounter();
  initOrderFilters();
  initDisputeModal();
  initInvoiceSelection();
  initBuyerProfileSave();
  initDynamicGreeting();
});

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function initDynamicGreeting() {
  const greetingEl = document.getElementById('buyerGreeting');
  if (greetingEl) {
    greetingEl.textContent = `${getTimeGreeting()}, Anil`;
  }
}

function applyBuyerRole(role) {
  const roleLabels = {
    hotel: 'Hotel',
    restaurant: 'Restaurant',
    wholesaler: 'Wholesaler',
    consumer: 'Consumer'
  };

  document.body.setAttribute('data-buyer-role', role);

  const roleBadge = document.getElementById('buyerRoleBadge');
  if (roleBadge) roleBadge.textContent = roleLabels[role] || 'Hotel';

  document.querySelectorAll('.buyer-page .user-info p').forEach(label => {
    label.textContent = `${roleLabels[role] || 'Hotel'} Buyer`;
  });

  const standingNav = document.querySelector('.buyer-nav-standing');
  if (standingNav) {
    standingNav.parentElement.style.display = ['hotel', 'restaurant'].includes(role) ? '' : 'none';
  }
}

function showBuyerToast(message) {
  const toastEl = document.getElementById('buyerToast');
  if (!toastEl || !window.bootstrap) return;

  const body = toastEl.querySelector('.toast-body');
  if (body) body.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl).show();
}

function initStandingOrders() {
  document.querySelectorAll('.standing-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      const badge = row.querySelector('.standing-status');
      const isPaused = badge.textContent.trim() === 'Paused';

      badge.textContent = isPaused ? 'Active' : 'Paused';
      badge.className = isPaused ? 'badge bg-success standing-status' : 'badge bg-secondary standing-status';
      button.textContent = isPaused ? 'Pause' : 'Resume';
      showBuyerToast(isPaused ? 'Standing order resumed.' : 'Standing order paused.');
    });
  });

  document.querySelectorAll('.standing-cancel').forEach(button => {
    button.addEventListener('click', () => {
      const row = button.closest('tr');
      const badge = row.querySelector('.standing-status');
      badge.textContent = 'Cancelled';
      badge.className = 'badge bg-danger standing-status';
      row.classList.add('opacity-75');
      button.disabled = true;
      showBuyerToast('Standing order cancelled.');
    });
  });
}

function initQuickReorder() {
  const button = document.getElementById('quickReorderBtn');
  if (!button) return;

  button.addEventListener('click', () => {
    button.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Creating order...';
    button.disabled = true;

    setTimeout(() => {
      button.innerHTML = '<i class="bi bi-check2"></i> Reorder Draft Ready';
      showBuyerToast('Last week order copied as a new draft.');
    }, 700);
  });
}

function initDemandSearch() {
  const input = document.getElementById('buyerDemandSearch');
  const searchButton = document.getElementById('buyerDemandBtn');
  if (!input) return;

  document.querySelectorAll('.quick-demand-chips button').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.demand || button.textContent.trim();
      showBuyerToast(`Demand added: ${input.value}`);
    });
  });

  if (searchButton) {
    searchButton.addEventListener('click', () => {
      const value = input.value.trim();
      if (!value) {
        showBuyerToast('Type a crop or choose a quick demand chip.');
        return;
      }
      showBuyerToast(`Finding best farmer matches for ${value}.`);
    });
  }
}

function initSupplierBoard() {
  const select = document.getElementById('supplierCropSelect');
  const rows = document.querySelectorAll('.supplier-row');
  if (!select || !rows.length) return;

  function filterRows() {
    rows.forEach(row => {
      row.classList.toggle('d-none', row.dataset.crop !== select.value);
    });
  }

  select.addEventListener('change', filterRows);
  filterRows();

  document.querySelectorAll('.add-to-draft').forEach(button => {
    button.addEventListener('click', () => {
      const countBadge = document.getElementById('cartCountBadge');
      const currentCount = countBadge ? Number(countBadge.textContent || '0') : 0;
      if (countBadge) countBadge.textContent = String(currentCount + 1);
      button.classList.remove('btn-outline-success', 'btn-success');
      button.classList.add('btn-secondary');
      button.textContent = 'Added';
      button.disabled = true;
      showBuyerToast(`${button.dataset.item || 'Item'} added to draft cart.`);
    });
  });

  const checkoutButton = document.getElementById('checkoutDraftBtn');
  if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
      checkoutButton.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Sending...';
      checkoutButton.disabled = true;
      setTimeout(() => {
        checkoutButton.innerHTML = '<i class="bi bi-check2-circle"></i> Enquiries Sent';
        showBuyerToast('Enquiries sent to selected farmers.');
      }, 700);
    });
  }
}

function initDeliverySlots() {
  const slots = document.querySelectorAll('.delivery-slot');
  slots.forEach(slot => {
    slot.addEventListener('click', () => {
      slots.forEach(item => item.classList.remove('active'));
      slot.classList.add('active');
      const title = slot.querySelector('strong')?.textContent || 'selected slot';
      showBuyerToast(`Delivery slot selected: ${title}.`);
    });
  });
}

function initSavingsCounter() {
  const counter = document.getElementById('savingsCounter');
  if (!counter) return;

  const target = Number(counter.dataset.target || '0');
  let current = 0;
  const step = Math.max(8, Math.ceil(target / 45));

  const timer = setInterval(() => {
    current = Math.min(target, current + step);
    counter.textContent = current.toLocaleString('en-IN');
    if (current >= target) clearInterval(timer);
  }, 24);
}

function initOrderFilters() {
  const filters = document.getElementById('orderFilters');
  if (!filters) return;

  const buttons = filters.querySelectorAll('button');
  const cards = document.querySelectorAll('.buyer-order-card');
  const empty = document.getElementById('ordersEmpty');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visible = 0;

      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      cards.forEach(card => {
        const matches = filter === 'all' || card.dataset.status === filter;
        card.classList.toggle('d-none', !matches);
        if (matches) visible++;
      });

      if (empty) empty.classList.toggle('d-none', visible !== 0);
    });
  });
}

function initDisputeModal() {
  const modalEl = document.getElementById('disputeModal');
  if (!modalEl || !window.bootstrap) return;

  const modal = new bootstrap.Modal(modalEl);
  const label = document.getElementById('disputeOrderId');

  document.querySelectorAll('.dispute-btn').forEach(button => {
    button.addEventListener('click', () => {
      if (label) label.textContent = `Order #${button.dataset.order}`;
      modal.show();
    });
  });
}

function initInvoiceSelection() {
  const checkboxes = document.querySelectorAll('.invoice-checkbox');
  const selectAll = document.getElementById('invoiceSelectAll');
  const bulkButton = document.getElementById('bulkDownloadBtn');
  if (!checkboxes.length || !bulkButton) return;

  function refreshBulkState() {
    const selected = Array.from(checkboxes).filter(cb => cb.checked).length;
    bulkButton.disabled = selected === 0;
    bulkButton.innerHTML = selected === 0
      ? '<i class="bi bi-file-zip"></i> Bulk Download ZIP'
      : `<i class="bi bi-file-zip"></i> Download ${selected} Selected`;

    if (selectAll) {
      selectAll.checked = selected === checkboxes.length;
      selectAll.indeterminate = selected > 0 && selected < checkboxes.length;
    }
  }

  checkboxes.forEach(cb => cb.addEventListener('change', refreshBulkState));
  if (selectAll) {
    selectAll.addEventListener('change', () => {
      checkboxes.forEach(cb => cb.checked = selectAll.checked);
      refreshBulkState();
    });
  }

  bulkButton.addEventListener('click', () => {
    showBuyerToast('Selected invoices are being prepared as a ZIP.');
  });
}

function initBuyerProfileSave() {
  const form = document.getElementById('buyerProfileForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    showBuyerToast('Buyer profile saved.');
  });
}
