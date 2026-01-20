document.addEventListener('DOMContentLoaded', function() {
    const orderButton = document.querySelector('.order-button');
    const notepad = document.querySelector('.notepad');
    const addressInput = document.querySelector('.address-input');
    
    console.log('Address input found:', addressInput);
    
    // Auto-fill address if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.address) {
        addressInput.value = currentUser.address;
    }
    
    orderButton.addEventListener('click', function() {
        const orderText = notepad.value.trim();
        const addressText = addressInput.value.trim();
        
        console.log('Order button clicked!');
        console.log('Order text:', orderText);
        console.log('Address text:', addressText);
        console.log('Address input value:', addressInput.value);
        console.log('Address text trimmed:', addressText);
        
        if (orderText === '') {
            alert('Please enter your order first!');
            return;
        }
        
        if (addressText === '') {
            alert('Please enter your address first!');
            return;
        }
        
        console.log('Navigating to order-received.html...');
        // Navigate to order received page
        window.location.href = 'order-received.html';
    });
    
    // Update profile panel based on login state
    updateProfilePanel();
    
    // Close profile panel when clicking outside
    document.addEventListener('click', function(event) {
        const profilePanel = document.getElementById('profile-panel');
        const profileIcon = document.querySelector('.profile-icon');
        
        // Check if click is outside profile panel and not on profile icon
        if (profilePanel && 
            !profilePanel.contains(event.target) && 
            !profilePanel.contains(event.target.parentElement) &&
            !profileIcon.contains(event.target) &&
            !profileIcon.contains(event.target)) {
            
            profilePanel.classList.remove('active');
        }
    });
});

function updateProfilePanel() {
    const currentUser = userDB.getCurrentUser();
    const loggedInView = document.getElementById('logged-in-view');
    const notLoggedInView = document.getElementById('not-logged-in-view');
    
    if (currentUser) {
        // Show logged in state
        loggedInView.style.display = 'flex';
        notLoggedInView.style.display = 'none';
        
        // Update user information with fallbacks
        const displayName = currentUser.name || currentUser.username || 'User';
        const displayPhone = currentUser.phone || 'No phone';
        const displayAddress = currentUser.address || 'No address';
        
        document.getElementById('profile-name').textContent = displayName;
        document.getElementById('profile-number').textContent = displayPhone;
        document.getElementById('profile-address').textContent = displayAddress;
    } else {
        // Show not logged in state
        loggedInView.style.display = 'none';
        notLoggedInView.style.display = 'flex';
    }
}

function toggleProfile() {
    const panel = document.getElementById('profile-panel');
    panel.classList.toggle('active');
    
    // Update panel content when opening
    if (panel.classList.contains('active')) {
        updateProfilePanel();
    }
}

function goHome() {
    window.location.href = 'index.html';
}

function signUp() {
    window.location.href = 'signup.html';
}

function logIn() {
    window.location.href = 'login.html';
}

function logOut() {
    const result = userDB.logout();
    if (result.success) {
        alert('Logged out successfully!');
        updateProfilePanel();
    }
}

function openProfile() {
    // Navigate to profile page (placeholder for now)
    alert('Profile page coming soon!');
}
