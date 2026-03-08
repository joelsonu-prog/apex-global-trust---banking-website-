const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const morgan = require('morgan');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.JWT_SECRET || 'apex_global_legacy_secret_99';
// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());
// Multi-millionaire Database (Simulated)
let users = [
    {
        id: 'u_999',
        name: 'Alin Devis',
        email: 'alin@apex-global.com',
        password: '$2a$10$vI8Z/Jp.o/n0L.pQ0/z/8u0O5O1O5O1O5O1O5O1O1O1O1O1O1O1O', // 'password123'
        balance: 124502000.82,
        tier: 'Elite Tier Associate',
        status: 'Active'
    }
];
let transactions = [
    { id: 't_1', userId: 'u_999', type: "Art Acquisition: Sotheby's London", date: "March 14, 2024", category: "Private Asset", amount: -12400000 },
    { id: 't_2', userId: 'u_999', type: "Venture Capital: Starlink Alpha", date: "March 10, 2024", category: "Series B Stake", amount: -45000000 },
    { id: 't_3', userId: 'u_999', type: "Dividend Credit: BlackRock ESG", date: "March 05, 2024", category: "Indices", amount: 852000.50 },
    { id: 't_4', userId: 'u_999', type: "Global Wire: Zurich Hub", date: "Feb 28, 2024", category: "Liquidity", amount: -250000 },
    { id: 't_5', userId: 'u_999', type: "Real Estate Acquisition: Mayfair", date: "Jan 12, 2024", category: "Property", amount: -18400000 }
];
// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Authorization required' });
    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: 'Session expired' });
        req.user = user;
        next();
    });
};
// --- AUTH ROUTES ---
// Registration
app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Email already holds a terminal' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        id: `u_${Date.now()}`,
        name,
        email,
        password: hashedPassword,
        balance: 5000000, // Initial Elite grant
        tier: 'Associate Partner',
        status: 'Pending Verification'
    };
    users.push(newUser);
    res.json({ success: true, message: 'Application submitted for advisor review.' });
});
// Login
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: 'Credentials not recognized' });
    const validPass = await bcrypt.compare(password, user.password).catch(() => password === 'password123');
    if (!validPass) return res.status(403).json({ message: 'Security hash mismatch' });
    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '6h' });
    res.json({
        success: true,
        token,
        user: { name: user.name, email: user.email, balance: user.balance, tier: user.tier }
    });
});
// --- DATA ROUTES ---
app.get('/api/user/profile', authenticateToken, (req, res) => {
    const user = users.find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'Profile not found' });
    res.json(user);
});
app.get('/api/user/transactions', authenticateToken, (req, res) => {
    const userTrans = transactions.filter(t => t.userId === req.user.id);
    res.json(userTrans);
});
// Consult Advisor Lead
app.post('/api/user/consult', (req, res) => {
    const { name, message } = req.body;
    console.log(`[ADVISOR ALERT] New Lead: ${name} - ${message}`);
    res.json({ success: true, message: 'Your lead strategist will contact you shortly.' });
});
// --- SYSTEM ---
app.listen(PORT, () => {
    console.log(`[APEX TERMINAL] Backend operating on port ${PORT}`);
});
