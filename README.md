# HTML to PDF Converter

A modern web application that converts HTML code into PDF documents using React, Express, and Puppeteer.

## Features

- 🎨 Modern UI built with React and shadcn/ui components
- 📄 High-quality PDF generation using Puppeteer (headless Chrome)
- ⚡ Real-time conversion with instant download
- 🎯 Full HTML5 and CSS3 support
- 📱 Responsive design that works on all devices
- 🔧 Custom filename option for generated PDFs

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- shadcn/ui for modern UI components
- Tailwind CSS for styling

### Backend
- Node.js with Express
- Puppeteer for PDF generation
- CORS enabled for cross-origin requests

## Installation

1. Clone the repository:
```bash
git clone https://github.com/kevinfar25/html-to-pdf.git
cd html-to-pdf
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

## Running Locally

1. Start the backend server:
```bash
npm start
```
The server will run on http://localhost:3001

2. In a new terminal, start the frontend:
```bash
cd client
npm run dev
```
The frontend will run on http://localhost:5173

## Usage

1. Open http://localhost:5173 in your browser
2. Paste your HTML code in the textarea (sample HTML is pre-loaded)
3. Optionally specify a custom filename
4. Click "Convert to PDF"
5. The PDF will automatically download to your computer

## API Endpoint

The backend exposes a single endpoint:

### Local Development:
```
POST http://localhost:3001/convert
Content-Type: application/json

{
  "html": "<html>...</html>",
  "filename": "document.pdf"
}
```

### Production API (Hosted on Render):
```
POST https://html-to-pdf-dwng.onrender.com/convert
Content-Type: application/json

{
  "html": "<html>...</html>",
  "filename": "document.pdf"
}
```

### Example with curl:
```bash
curl -X POST https://html-to-pdf-dwng.onrender.com/convert \
  -H "Content-Type: application/json" \
  -d '{"html":"<h1>Hello World</h1>"}' \
  --output test.pdf
```

## Deployment

This application can be deployed to various platforms:

- **Vercel**: Best for the frontend with serverless functions
- **Render.com**: Good for full-stack deployment
- **Railway**: Easy deployment with good free tier
- **Fly.io**: Great for containerized deployments

## License

MIT