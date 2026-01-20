document.addEventListener('DOMContentLoaded', function() {
    // Simulate driver search and notification
    setTimeout(() => {
        // Simulate driver found notification to another user
        console.log('Driver found! Notifying available drivers...');
        
        // Simulate driver acceptance after 2 seconds
        setTimeout(() => {
            // Navigate to driver found page
            window.location.href = 'driver-found.html';
        }, 2000);
    }, 3000);
    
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

function toggleProfile() {
    const panel = document.getElementById('profile-panel');
    panel.classList.toggle('active');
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
    // Clear user data and redirect to home
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function updateProfilePanel() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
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

function openProfile() {
    // Navigate to profile page (placeholder for now)
    alert('Profile page coming soon!');
}
