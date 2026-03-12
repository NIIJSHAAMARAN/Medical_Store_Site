const API_URL = 'http://localhost:3000/api';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const submitBtn = document.getElementById('submitBtn');
  const originalText = submitBtn.innerHTML;
  
  // Disable button and show loading
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
  
  // Get form data
  const formData = {
    username: document.getElementById('username').value.trim(),
    password: document.getElementById('password').value
  };
  
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // Store token and user info in localStorage
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify({
        id: data.data.id,
        username: data.data.username,
        fullName: data.data.fullName,
        email: data.data.email,
        storeName: data.data.storeName
      }));
      
      showAlert('Login successful! Redirecting to dashboard...', 'success');
      
      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);
    } else {
      showAlert(data.message || 'Login failed. Please check your credentials.', 'error');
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