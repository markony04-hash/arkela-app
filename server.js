const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS for all routes
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Serve static files from current directory
app.use(express.static(__dirname));

// In-memory database (shared across all requests)
let database = {
    users: [],
    currentUser: null
};

// Load existing data from localStorage if available
try {
    const fs = require('fs');
    const localStoragePath = path.join(__dirname, 'localStorage.json');
    if (fs.existsSync(localStoragePath)) {
        const data = fs.readFileSync(localStoragePath, 'utf8');
        database = JSON.parse(data);
        console.log('Loaded existing database:', database.users.length, 'users');
    }
} catch (error) {
    console.log('Error loading existing data:', error);
}

// API Routes
app.get('/api/users', (req, res) => {
    res.json(database.users);
});

app.get('/api/current-user', (req, res) => {
    res.json(database.currentUser);
});

app.post('/api/signup', (req, res) => {
    try {
        const { username, phone, address, password } = req.body;
        
        // Check if user exists
        const existingUser = database.users.find(u => 
            (u.username === username || u.name === username)
        );
        
        if (existingUser) {
            return res.status(400).json({ 
                success: false, 
                message: 'Username already registered' 
            });
        }
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            username,
            phone,
            address,
            password,
            createdAt: new Date().toISOString()
        };
        
        database.users.push(newUser);
        
        // Save to file
        try {
            const fs = require('fs');
            const localStoragePath = path.join(__dirname, 'localStorage.json');
            fs.writeFileSync(localStoragePath, JSON.stringify(database, null, 2));
        } catch (error) {
            console.log('Error saving data:', error);
        }
        
        res.json({ 
            success: true, 
            message: 'User registered successfully', 
            user: newUser 
        });
        
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

app.post('/api/login', (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Find user
        const user = database.users.find(u => 
            (u.username === username || u.name === username) && u.password === password
        );
        
        if (user) {
            database.currentUser = user;
            
            res.json({ 
                success: true, 
                message: 'Login successful', 
                user: user 
            });
        } else {
            res.status(401).json({ 
                success: false, 
                message: 'Invalid username or password' 
            });
        }
        
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

app.post('/api/logout', (req, res) => {
    database.currentUser = null;
    res.json({ 
        success: true, 
        message: 'Logged out successfully' 
    });
});

// Serve main page with server data
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PaBiLi - Order Anything App</title>
    <link rel="stylesheet" href="/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="welcome-container">
        <div class="logo">PaBiLi</div>
        <div class="enter-button">enter</div>
        <div class="profile-icon" onclick="toggleProfile()">
            <div class="logged-in-text" id="logged-in-text" style="display: none; font-size: 0.5rem; margin-top: -10px; color: #ffff00;">Logged in as: <span id="current-user-name"></span></div>
        </div>
        <div class="home-icon" onclick="goHome()"></div>
        <div class="signup-button" onclick="signUp()">sign-up</div>
        <div class="login-button" onclick="logIn()">log-in</div>
    </div>
    
    <!-- Profile Side Panel -->
    <div id="profile-panel" class="profile-panel">
        <div class="profile-panel-content">
            <div class="profile-panel-header">
                <div class="profile-panel-close" onclick="toggleProfile()">×</div>
            </div>
            
            <!-- Logged In State -->
            <div id="logged-in-view" class="profile-view" style="display: none;">
                <div class="profile-panel-icon"></div>
                <div class="profile-panel-info">
                    <div class="profile-welcome">Welcome!</div>
                    <div class="profile-name" id="profile-name">Juan Dela Cruz</div>
                    <div class="profile-number" id="profile-number">+63 912 345 6789</div>
                    <div class="profile-address" id="profile-address">123 Main St, Manila, Philippines</div>
                    <div class="profile-email" id="profile-email">juan.delacruz@email.com</div>
                </div>
                <div class="profile-panel-actions">
                    <div class="profile-logout-button" onclick="logOut()">log out</div>
                </div>
            </div>
            
            <!-- Not Logged In State -->
            <div id="not-logged-in-view" class="profile-view">
                <div class="profile-panel-icon"></div>
                <div class="profile-panel-actions">
                    <div class="profile-login-button" onclick="logIn()">log-in</div>
                    <div class="profile-signup-button" onclick="signUp()">sign up</div>
                </div>
            </div>
        </div>
    </div>
    
    <script>
        // Server-side data
        const serverData = ${JSON.stringify(database).replace(/</g, '\\\\$&')};
        
        // Client-side functions
        function getAllUsers() {
            return ${serverData}.users;
        }
        
        function getCurrentUser() {
            return ${serverData}.currentUser;
        }
        
        function updateProfilePanel() {
            const currentUser = getCurrentUser();
            const loggedInView = document.getElementById('logged-in-view');
            const notLoggedInView = document.getElementById('not-logged-in-view');
            const loggedInText = document.getElementById('logged-in-text');
            const currentUserName = document.getElementById('current-user-name');
            
            if (currentUser) {
                loggedInView.style.display = 'flex';
                notLoggedInView.style.display = 'none';
                
                const displayName = currentUser.name || currentUser.username || 'User';
                const displayPhone = currentUser.phone || 'No phone';
                const displayAddress = currentUser.address || 'No address';
                
                document.getElementById('profile-name').textContent = displayName;
                document.getElementById('profile-number').textContent = displayPhone;
                document.getElementById('profile-address').textContent = displayAddress;
                
                if (loggedInText && currentUserName) {
                    loggedInText.style.display = 'block';
                    currentUserName.textContent = displayName;
                }
            } else {
                loggedInView.style.display = 'none';
                notLoggedInView.style.display = 'flex';
                
                if (loggedInText) {
                    loggedInText.style.display = 'none';
                }
            }
        }
        
        function toggleProfile() {
            const panel = document.getElementById('profile-panel');
            panel.classList.toggle('active');
            if (panel.classList.contains('active')) {
                updateProfilePanel();
            }
        }
        
        function logIn() {
            window.location.href = '/login.html';
        }
        
        function signUp() {
            window.location.href = '/signup.html';
        }
        
        function logOut() {
            fetch('/api/logout', { method: 'POST' })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        updateProfilePanel();
                        alert('Logged out successfully!');
                    }
                });
        }
        
        function goHome() {
            window.location.href = '/';
        }
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            updateProfilePanel();
        });
    </script>
</body>
</html>
    `);
});

app.listen(PORT, () => {
    console.log(`🚀 PaBiLi server running on http://localhost:${PORT}`);
    console.log(`📊 Database has ${database.users.length} users`);
    console.log(`👤 Current user: ${database.currentUser ? (database.currentUser.name || database.currentUser.username) : 'None'}`);
});
