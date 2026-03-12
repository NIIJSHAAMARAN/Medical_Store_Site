const API_URL = 'http://localhost:3000/api';
let currentPage = 1;
let searchQuery = '';
let isEditMode = false;

// Check authentication
function checkAuth() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = '/login';
    return null;
  }
  return token;
}

// Load user info
function loadUserInfo() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    document.getElementById('userName').textContent = user.fullName;
  }
}

// Fetch medicines with pagination and search
async function fetchMedicines(page = 1, search = '') {
  const token = checkAuth();
  if (!token) return;
  
  try {
    const response = await fetch(`${API_URL}/medicines?page=${page}&limit=9&search=${search}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      displayMedicines(data.data);
      updateStats(data);
      createPagination(data.currentPage, data.totalPages);
    } else {
      if (response.status === 401) {
        localStorage.clear();
        window.location.href = '/login';
      }
      showAlert(data.message || 'Failed to fetch medicines', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showAlert('Network error. Please try again.', 'error');
  }
}

// Display medicines
function displayMedicines(medicines) {
  const container = document.getElementById('medicinesList');
  
  if (medicines.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <i class="fas fa-pills"></i>
        <h3>No Medicines Found</h3>
        <p>${searchQuery ? 'Try adjusting your search criteria' : 'Click "Add Medicine" to get started'}</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = medicines.map(medicine => {
    const stockLevel = medicine.stock > 50 ? 'high' : medicine.stock > 20 ? 'medium' : 'low';
    const expiryDate = new Date(medicine.expiryDate);
    const isExpiringSoon = (expiryDate - new Date()) < (30 * 24 * 60 * 60 * 1000);
    
    return `
      <div class="medicine-card">
        <div class="medicine-header">
          <div class="medicine-title">
            <h3>${medicine.name}</h3>
            <span class="medicine-category">${medicine.category}</span>
          </div>
          <div class="medicine-actions">
            <button class="icon-btn" onclick="editMedicine('${medicine._id}')" title="Edit">
              <i class="fas fa-edit"></i>
            </button>
            <button class="icon-btn delete" onclick="deleteMedicine('${medicine._id}')" title="Delete">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
        
        <div class="medicine-details">
          <div class="medicine-detail">
            <i class="fas fa-industry"></i>
            <span>${medicine.manufacturer}</span>
          </div>
          <div class="medicine-detail">
            <i class="fas fa-dollar-sign"></i>
            <span>₹${medicine.price.toFixed(2)}</span>
          </div>
          <div class="medicine-detail">
            <i class="fas fa-calendar${isExpiringSoon ? '-times' : ''}"></i>
            <span ${isExpiringSoon ? 'style="color: var(--danger-color); font-weight: 600;"' : ''}>
              Expires: ${formatDate(medicine.expiryDate)}
            </span>
          </div>
          ${medicine.description ? `
            <div class="medicine-detail">
              <i class="fas fa-info-circle"></i>
              <span>${medicine.description}</span>
            </div>
          ` : ''}
        </div>
        
        <div class="medicine-footer">
          <span class="stock-badge stock-${stockLevel}">
            <i class="fas fa-boxes"></i> Stock: ${medicine.stock}
          </span>
          <span class="added-time">${timeAgo(medicine.addedAt)}</span>
        </div>
      </div>
    `;
  }).join('');
}

// Update statistics
function updateStats(data) {
  document.getElementById('totalMedicines').textContent = data.total;
  
  // Calculate total stock
  const totalStock = data.data.reduce((sum, med) => sum + med.stock, 0);
  document.getElementById('totalStock').textContent = totalStock;
}

// Create pagination
function createPagination(currentPage, totalPages) {
  const container = document.getElementById('paginationContainer');
  
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }
  
  let html = `
    <button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
      <i class="fas fa-chevron-left"></i>
    </button>
  `;
  
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `
        <button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
          ${i}
        </button>
      `;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      html += `<span style="padding: 0.5rem;">...</span>`;
    }
  }
  
  html += `
    <button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
      <i class="fas fa-chevron-right"></i>
    </button>
  `;
  
  container.innerHTML = html;
}

// Change page
function changePage(page) {
  currentPage = page;
  fetchMedicines(page, searchQuery);
}

// Search functionality
let searchTimeout;
document.getElementById('searchInput').addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchQuery = e.target.value.trim();
  
  searchTimeout = setTimeout(() => {
    currentPage = 1;
    fetchMedicines(currentPage, searchQuery);
  }, 500);
});

// Modal functions
const modal = document.getElementById('medicineModal');
const addBtn = document.getElementById('addMedicineBtn');
const closeBtn = document.querySelector('.close');
const cancelBtn = document.getElementById('cancelBtn');

addBtn.onclick = () => openModal();
closeBtn.onclick = () => closeModal();
cancelBtn.onclick = () => closeModal();

window.onclick = (event) => {
  if (event.target === modal) {
    closeModal();
  }
};

function openModal(medicine = null) {
  isEditMode = !!medicine;
  document.getElementById('modalTitle').textContent = isEditMode ? 'Edit Medicine' : 'Add Medicine';
  document.getElementById('saveBtn').innerHTML = isEditMode ? 
    '<i class="fas fa-save"></i> Update Medicine' : 
    '<i class="fas fa-plus"></i> Add Medicine';
  
  if (medicine) {
    document.getElementById('medicineId').value = medicine._id;
    document.getElementById('medicineName').value = medicine.name;
    document.getElementById('manufacturer').value = medicine.manufacturer;
    document.getElementById('description').value = medicine.description || '';
    document.getElementById('price').value = medicine.price;
    document.getElementById('stock').value = medicine.stock;
    document.getElementById('category').value = medicine.category;
    document.getElementById('expiryDate').value = medicine.expiryDate.split('T')[0];
  } else {
    document.getElementById('medicineForm').reset();
    document.getElementById('medicineId').value = '';
  }
  
  modal.style.display = 'block';
}

function closeModal() {
  modal.style.display = 'none';
  document.getElementById('medicineForm').reset();
  isEditMode = false;
}

// Add/Update medicine
document.getElementById('medicineForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const token = checkAuth();
  if (!token) return;
  
  const saveBtn = document.getElementById('saveBtn');
  const originalText = saveBtn.innerHTML;
  saveBtn.disabled = true;
  saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  
  const medicineId = document.getElementById('medicineId').value;
  const formData = {
    name: document.getElementById('medicineName').value.trim(),
    manufacturer: document.getElementById('manufacturer').value.trim(),
    description: document.getElementById('description').value.trim(),
    price: parseFloat(document.getElementById('price').value),
    stock: parseInt(document.getElementById('stock').value),
    category: document.getElementById('category').value,
    expiryDate: document.getElementById('expiryDate').value
  };
  
  try {
    const url = isEditMode ? 
      `${API_URL}/medicines/${medicineId}` : 
      `${API_URL}/medicines`;
    
    const method = isEditMode ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      showAlert(data.message, 'success');
      closeModal();
      fetchMedicines(currentPage, searchQuery);
    } else {
      showAlert(data.message || 'Operation failed', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showAlert('Network error. Please try again.', 'error');
  } finally {
    saveBtn.disabled = false;
    saveBtn.innerHTML = originalText;
  }
});

// Edit medicine
async function editMedicine(id) {
  const token = checkAuth();
  if (!token) return;
  
  try {
    const response = await fetch(`${API_URL}/medicines/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      openModal(data.data);
    } else {
      showAlert(data.message || 'Failed to fetch medicine details', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showAlert('Network error. Please try again.', 'error');
  }
}

// Delete medicine
async function deleteMedicine(id) {
  if (!confirm('Are you sure you want to delete this medicine?')) {
    return;
  }
  
  const token = checkAuth();
  if (!token) return;
  
  try {
    const response = await fetch(`${API_URL}/medicines/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      showAlert(data.message, 'success');
      fetchMedicines(currentPage, searchQuery);
    } else {
      showAlert(data.message || 'Failed to delete medicine', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showAlert('Network error. Please try again.', 'error');
  }
}

// Logout
document.getElementById('logoutBtn').addEventListener('click', async () => {
  const token = checkAuth();
  if (!token) return;
  
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    localStorage.clear();
    window.location.href = '/login';
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  loadUserInfo();
  fetchMedicines();
});

// Utility functions (if not in main.js)
function showAlert(message, type = 'success') {
  const alertContainer = document.getElementById('alertContainer');
  if (!alertContainer) return;

  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
    <span>${message}</span>
  `;
  
  alertContainer.innerHTML = '';
  alertContainer.appendChild(alert);
  
  setTimeout(() => {
    alert.style.opacity = '0';
    alert.style.transition = 'opacity 0.3s';
    setTimeout(() => alert.remove(), 300);
  }, 5000);
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  };
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`;
    }
  }
  
  return 'Just now';
}