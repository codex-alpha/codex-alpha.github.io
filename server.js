const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from current dir

// Mock Database for Projects
const projects = [
    {
        id: 1,
        title: "Sales Data Analysis",
        description: "Analyzed sales data to identify trends, patterns, and top-performing products.",
        icon: "fas fa-chart-line",
        tech: ["Python", "Pandas", "Matplotlib"],
        contributions: ["Cleaned raw data with Python", "Exploratory Data Analysis", "Visualized revenue trends"]
    },
    {
        id: 2,
        title: "Student Performance Analysis",
        description: "Analyzed academic data to identify factors influencing student performance.",
        icon: "fas fa-user-graduate",
        tech: ["Python", "Seaborn", "Excel"],
        contributions: ["Data cleaning & feature analysis", "Score distribution visualization", "Correlation analysis"]
    },
    {
        id: 3,
        title: "COVID-19 Data Analysis",
        description: "Worked with real-world COVID-19 datasets to analyze trends over time.",
        icon: "fas fa-virus",
        tech: ["Python", "Pandas", "Matplotlib"],
        contributions: ["Time-series data analysis", "Trend visualization", "Insight-driven interpretation"]
    }
];

// API Endpoints

// Get Projects
app.get('/api/projects', (req, res) => {
    res.json(projects);
});

// Handle Contact Form
app.post('/api/contact', (req, res) => {
    const { email, message } = req.body;

    if (!email) {
        return res.status(400).json({ status: 'error', message: 'Email is required' });
    }

    // In a real app, you would send an email or store this in a DB
    console.log(`New Contact Request from ${email}: ${message || 'No message'}`);

    res.json({ status: 'success', message: 'Message received! I will get back to you soon.' });
});

// Serve index.html for root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
