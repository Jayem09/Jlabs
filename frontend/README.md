# Frontend - IP Geolocation App

React frontend application for IP geolocation lookup.

## Installation

### Prerequisites

- Node.js v14 or higher
- npm (comes with Node.js)

### Setup Steps

1. **Install Dependencies**

   All dependencies are listed in `package.json`. Install them with:

   ```bash
   npm install
   ```

   This will install:

   - `react` - React library
   - `react-dom` - React DOM rendering
   - `react-router-dom` - Client-side routing
   - `axios` - HTTP client for API calls
   - `leaflet` - Interactive maps library
   - `react-leaflet` - React components for Leaflet
   - `react-scripts` - Create React App build tools

2. **Configure API URL** (if needed)

   The default API URL is `http://localhost:8000`. To change it:

   - Edit `src/config/api.js`
   - Or set environment variable `REACT_APP_API_URL`

3. **Start Development Server**

   ```bash
   npm start
   ```

   The app will open automatically at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

## Dependencies

All dependencies are managed through `package.json`. No manual installation required.

### Core Dependencies

- `react` ^19.2.3 - React library
- `react-dom` ^19.2.3 - React DOM rendering
- `react-router-dom` ^7.11.0 - Routing
- `axios` ^1.13.2 - HTTP client

### Map Dependencies

- `leaflet` ^1.9.4 - Map library
- `react-leaflet` ^5.0.0 - React wrapper for Leaflet

### Build Tools

- `react-scripts` 5.0.1 - Create React App scripts

## External Services

The frontend uses these external services (no API keys required):

1. **ipinfo.io** - IP geolocation API

   - Used for: Getting geolocation data for IP addresses
   - Endpoint: `https://ipinfo.io/{ip}/json`

2. **ipify.org** - Public IP detection

   - Used for: Getting user's current IP address
   - Endpoint: `https://api.ipify.org?format=json`

3. **OpenStreetMap** - Map tiles
   - Used for: Displaying maps (via Leaflet)
   - No API key required

## Project Structure

```
src/
├── components/     # Reusable components
│   └── Map.js     # Map component
├── config/        # Configuration files
│   └── api.js     # API endpoints
├── context/       # React context
│   └── AuthContext.js  # Authentication context
├── pages/         # Page components
│   ├── Login.js   # Login page
│   ├── Login.css  # Login styles
│   ├── Home.js    # Home page
│   └── Home.css   # Home styles
├── App.js         # Main app component
└── index.js       # Entry point
```

## Troubleshooting

**Cannot connect to backend:**

- Ensure backend is running on `http://localhost:8000`
- Check `src/config/api.js` for correct API URL
- Verify CORS is enabled in backend

**Map not displaying:**

- Ensure `leaflet` and `react-leaflet` are installed
- Check browser console for errors
- Verify internet connection (maps load from OpenStreetMap)

**Port 3000 already in use:**

- The app will prompt to use another port
- Or stop the process using port 3000

**Dependencies issues:**

```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Production Build

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `build/` directory, ready for deployment to Vercel or any static hosting service.
