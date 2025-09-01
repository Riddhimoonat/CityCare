// Common JavaScript functions for City Care application

// Credit system
function initializeCredits() {
  if (!localStorage.getItem('userCredits')) {
    localStorage.setItem('userCredits', '0');
  }
}

function getUserCredits() {
  return parseInt(localStorage.getItem('userCredits') || '0');
}

function addCredits(amount) {
  const currentCredits = getUserCredits();
  const newCredits = currentCredits + amount;
  localStorage.setItem('userCredits', newCredits.toString());
  return newCredits;
}

function displayCredits() {
  const creditsElement = document.getElementById('userCredits');
  if (creditsElement) {
    creditsElement.textContent = getUserCredits();
  }
}

// User authentication
function checkLogin() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if (!isLoggedIn) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUserName');
  window.location.href = 'login.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeCredits();
  displayCredits();
  
  // Update username display
  const userNameElement = document.getElementById('userName');
  if (userNameElement) {
    const userName = localStorage.getItem('currentUserName');
    userNameElement.textContent = userName ? `Welcome, ${userName}` : 'Welcome';
  }
});

// Report submission with credits
function submitReport(reportType, formData) {
  // Add credits for submitting a report
  const newCredits = addCredits(25);
  
  // Show success message with credits
  alert(`Report submitted successfully! You earned 25 credits. Your total credits: ${newCredits}`);
  
  // Update credits display
  displayCredits();
  
  return true;
}
