const API_URL = 'http://localhost:3000/api';

document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const submitBtn = document.getElementById('submitBtn');
  const originalText = submitBtn.innerHTML;
  
  // Disable button and show loading
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
  
  // Get form data
  const formData = {
    username: document.getElementById('username').value.trim(),
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value,
    fullName: document.getElementById('fullName').value.trim(),
    phoneNumber: document.getElementById('phoneNumber').value.trim(),
    storeName: document.getElementById('storeName').value.trim(),
    storeAddress: document.getElementById('storeAddress').value.trim(),
    licenseNumber: document.getElementById('licenseNumber').value.trim()
  };
  
  try {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      showAlert('Account created successfully! Redirecting to login...', 'success');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } else {
      showAlert(data.message || 'Registration failed. Please try again.', 'error');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  } catch (error) {
    console.error('Error:', error);
    showAlert('Network error. Please check your connection and try again.', 'error');
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
  }
});

// Phone number validation
document.getElementById('phoneNumber').addEventListener('input', function(e) {
  this.value = this.value.replace(/[^0-9]/g, '');
  if (this.value.length > 10) {
    this.value = this.value.slice(0, 10);
  }
});