document.addEventListener('DOMContentLoaded', function() {
    console.log('=== LOGIN PAGE LOADED ===');
    console.log('localStorage key "users":', localStorage.getItem('users'));
    console.log('Current users count:', userDB.getAllUsers().length);
    console.log('Available users:', userDB.getAllUsers().map(u => u.username || u.name));
    
    // DIRECT CHECK: See if currentUser exists in localStorage
    const directCurrentUser = localStorage.getItem('currentUser');
    console.log('Direct currentUser check:', directCurrentUser);
    
    const loginForm = document.getElementById('login-form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        
        // Debug logging
        console.log('=== LOGIN DEBUG ===');
        console.log('Username:', username);
        console.log('Password:', password);
        console.log('All users in database:', userDB.getAllUsers());
        
        // Validate form
        if (!validateLoginForm(username, password)) {
            console.log('Login validation failed');
            return;
        }
        
        // Login user
        console.log('Attempting login with:', username, password);
        const result = userDB.login(username, password);
        console.log('Login result:', result);
        
        if (result.success) {
            const displayName = result.user.name || result.user.username || 'User';
            console.log('Login successful for:', displayName);
            console.log('Setting currentUser in localStorage:', JSON.stringify(result.user));
            
            // Set current user and update UI
            localStorage.setItem('currentUser', JSON.stringify(result.user));
            
            alert('Login successful! Welcome back, ' + displayName + '!');
            
            // Navigate to index page
            window.location.href = 'index.html';
        } else {
            console.log('Login failed:', result.message);
            alert('Login failed: ' + result.message);
        }
    });
});

function validateLoginForm(username, password) {
    // Check if all fields are filled
    if (!username || !password) {
        alert('Please fill in all fields');
        return false;
    }
    
    // Validate username (alphanumeric, 3-20 chars)
    const usernameRegex = /^[a-zA-Z0-9]{3,20}$/;
    if (!usernameRegex.test(username)) {
        alert('Username must be 3-20 characters (letters and numbers only)');
        return false;
    }
    
    // Validate password
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return false;
    }
    
    return true;
}

function goHome() {
    window.location.href = 'index.html';
}
