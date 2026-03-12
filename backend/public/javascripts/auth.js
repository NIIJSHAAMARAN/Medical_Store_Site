// Signup form handler
document.addEventListener('DOMContentLoaded', function() {
  const signupForm = document.getElementById('signupForm');
  
  if (signupForm) {
    signupForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      // Get all form values
      const fullName = document.getElementById('fullName').value.trim();
      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();
      const phoneNumber = document.getElementById('phoneNumber').value.trim();
      const storeName = document.getElementById('storeName').value.trim();
      const storeAddress = document.getElementById('storeAddress').value.trim();
      const licenseNumber = document.getElementById('licenseNumber').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();
      
      console.log('Sending signup data:', {
        fullName, username, email, phoneNumber, 
        storeName, storeAddress, licenseNumber
      });
      
      try {
        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName,
            username,
            email,
            phoneNumber,
            storeName,
            storeAddress,
            licenseNumber,
            password,
            confirmPassword
          })
        });
        
        const data = await response.json();
        
        if (data.success) {
          alert('Signup successful! ' + data.message);
          window.location.href = '/login';
        } else {
          alert('Signup failed: ' + data.message);
        }
        
      } catch (error) {
        console.error('Error:', error);
        alert('Network error. Please check your connection and try again.');
      }
    });
  }
});

// Login form handler (keep as is)
document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: email,
            password: password
          })
        });
        
        const data = await response.json();
        
        if (data.success) {
          alert('Login successful!');
          window.location.href = '/';
        } else {
          alert('Login failed: ' + data.message);
        }
        
      } catch (error) {
        console.error('Error:', error);
        alert('Network error. Please check your connection and try again.');
      }
    });
  }
});