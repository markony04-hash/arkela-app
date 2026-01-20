document.addEventListener('DOMContentLoaded', function() {
    const enterButton = document.querySelector('.enter-button');
    
    enterButton.addEventListener('click', function() {
        // Navigate to order page
        window.location.href = 'order.html';
    });
    
    // Update profile panel based on login state
    updateProfilePanel();
    
    // Force update after delay to ensure DOM is ready
    setTimeout(function() {
        updateProfilePanel();
    }, 100);
    
    // Check if profile update was triggered from login
    if (sessionStorage.getItem('update_profile_on_load') === 'true') {
        sessionStorage.removeItem('update_profile_on_load');
        setTimeout(updateProfilePanel, 100);
    }
    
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
    const loggedInText = document.getElementById('logged-in-text');
    const currentUserName = document.getElementById('current-user-name');
    
    console.log('=== UPDATE PROFILE PANEL ===');
    console.log('Current user:', currentUser);
    console.log('Elements found:', {
        loggedInView: !!loggedInView,
        notLoggedInView: !!notLoggedInView,
        loggedInText: !!loggedInText,
        currentUserName: !!currentUserName
    });
    
    if (currentUser) {
        console.log('User is logged in, updating UI...');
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
        
        // Show logged in text next to profile icon
        if (loggedInText && currentUserName) {
            console.log('Showing logged in text for:', displayName);
            loggedInText.style.display = 'block';
            currentUserName.textContent = displayName;
        }
        
        // Add welcome message
        console.log('Welcome! Logged in as:', displayName);
        console.log('Phone:', displayPhone);
        console.log('Address:', displayAddress);
        console.log('Email:', displayEmail);
    } else {
        console.log('User is not logged in, hiding UI...');
        // Show not logged in state
        loggedInView.style.display = 'none';
        notLoggedInView.style.display = 'flex';
        
        // Hide logged in text
        if (loggedInText) {
            loggedInText.style.display = 'none';
        }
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
