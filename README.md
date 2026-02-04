# BeatVerse - Drum Kits E-Commerce Store

🌐 **Live Website**: [View on GitHub Pages](https://shivhare-anshul.github.io/beatverse/)

## How to Run Locally

### Method 1: Python Server (Recommended)

1. Open Terminal
2. Navigate to the project folder:
   ```bash
   cd /Users/anshul/Desktop/Website
   ```
3. Start the server on port 8080:
   ```bash
   python3 -m http.server 8080
   ```
4. Open your browser and go to:
   ```
   http://localhost:8080
   ```
5. Keep the Terminal window open while browsing

### Method 2: Using the Startup Script

1. Open Terminal
2. Run:
   ```bash
   cd /Users/anshul/Desktop/Website
   ./start-server.sh
   ```
3. Open your browser to: `http://localhost:8080`

### Method 3: Open File Directly (Quick Test)

Simply double-click `index.html` in Finder to open it in your browser.

Note: Some features may not work perfectly when opening directly (like CORS), but the basic site will display.

## Features

- Clean, minimal e-commerce design
- Product catalog with 6 drum kits
- Click any product to see detailed descriptions
- Shopping cart functionality
- Responsive design

## Troubleshooting

If port 8080 is busy, try:
- Port 3000: `python3 -m http.server 3000`
- Port 5000: `python3 -m http.server 5000`
- Port 9000: `python3 -m http.server 9000`

Then visit `http://localhost:[PORT]` in your browser.
