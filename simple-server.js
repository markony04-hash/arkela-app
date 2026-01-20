const http = require('http');
const url = require('url');
const path = require('path');

const PORT = 3000;

// In-memory database
let database = {
    users: [],
    currentUser: null
};

// Load existing data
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

// Simple server
const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    const parsedUrl = url.parse(req.url, true);
    const method = req.method;
    
    // API Routes
    if (parsedUrl.pathname === '/api/users' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(database.users));
        return;
    }
    
    if (parsedUrl.pathname === '/api/current-user' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(database.currentUser));
        return;
    }
    
    if (parsedUrl.pathname === '/api/signup' && method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const { username, phone, address, password } = JSON.parse(body);
                
                const existingUser = database.users.find(u => 
                    (u.username === username || u.name === username)
                );
                
                if (existingUser) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ 
                        success: false, 
                        message: 'Username already registered' 
                    }));
                    return;
                }
                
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
                    fs.writeFileSync(localStoragePath, JSON.stringify(database, null, 2));
                } catch (error) {
                    console.log('Error saving data:', error);
                }
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ 
                    success: true, 
                    message: 'User registered successfully', 
                    user: newUser 
                }));
            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ 
                    success: false, 
                    message: 'Server error' 
                }));
            }
        });
        return;
    }
    
    if (parsedUrl.pathname === '/api/login' && method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const { username, password } = JSON.parse(body);
                
                const user = database.users.find(u => 
                    (u.username === username || u.name === username) && u.password === password
                );
                
                if (user) {
                    database.currentUser = user;
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ 
                        success: true, 
                        message: 'Login successful', 
                        user: user 
                    }));
                } else {
                    res.writeHead(401, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ 
                        success: false, 
                        message: 'Invalid username or password' 
                    }));
                }
            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ 
                    success: false, 
                    message: 'Server error' 
                }));
            }
        });
        return;
    }
    
    if (parsedUrl.pathname === '/api/logout' && method === 'POST') {
        database.currentUser = null;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
            success: true, 
            message: 'Logged out successfully' 
        }));
        return;
    }
    
    // Serve static files or main page
    let filePath = '.' + parsedUrl.pathname;
    if (filePath === './') filePath = './index.html';
    
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    try {
        const fileContent = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(fileContent);
    } catch (error) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('File not found');
    }
});

server.listen(PORT, () => {
    console.log(`🚀 PaBiLi server running on http://localhost:${PORT}`);
    console.log(`📊 Database has ${database.users.length} users`);
    console.log(`👤 Current user: ${database.currentUser ? (database.currentUser.name || database.currentUser.username) : 'None'}`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser`);
});
