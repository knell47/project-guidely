/**
 * auth.js
 * Handles the login functionality and form UI variations for Customers and Guides.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const loginTabs = document.querySelectorAll('.login-tab');
    const loginForm = document.getElementById('loginForm');
    const guideHint = document.getElementById('guideHint');
    
    let currentLoginType = 'customer'; // Default

    // Handle Tab Switching
    if (loginTabs.length > 0) {
        loginTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                // Remove active from all
                loginTabs.forEach(t => t.classList.remove('active'));
                
                // Add active to clicked
                e.target.classList.add('active');
                
                // Set state
                currentLoginType = e.target.getAttribute('data-type');
                
                // Update UI based on type
                if (currentLoginType === 'guide') {
                    guideHint.style.display = 'block';
                    // In a real app we might change the API endpoint here
                } else {
                    guideHint.style.display = 'none';
                }
            });
        });
    }

    // Handle Form Submission (Mocking Login)
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email && password) {
                // Showing a loading state
                const submitBtn = loginForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                submitBtn.innerText = 'Authenticating...';
                submitBtn.disabled = true;

                // Simulate network delay
                setTimeout(() => {
                    // Redirect to dashboard (mock login success)
                    // In a real app, you would pass JWT tokens to localStorage
                    localStorage.setItem('guidely_user', JSON.stringify({
                        email: email,
                        type: currentLoginType
                    }));
                    
                    if (currentLoginType === 'guide') {
                        window.location.href = 'guide-dashboard.html';
                    } else {
                        window.location.href = 'dashboard.html';
                    }
                }, 1000);
            }
        });
    }
});
