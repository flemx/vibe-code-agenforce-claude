# Agentforce Vibes Workshop - Interactive Guide

A beautiful, interactive web application for the WorldTour Amsterdam Agentforce Vibes Workshop.

## Features

- 📱 Responsive design with sidebar navigation
- 💻 Beautiful code blocks with syntax highlighting and copy functionality
- 🖼️ Clickable images that expand to full size
- ⚡ Built with Vite for fast development and building
- ⚛️ React-based with modern UI components

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
guide/
├── images/              # Workshop images
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx       # Navigation sidebar
│   │   ├── MainContent.jsx   # Main content container
│   │   ├── CodeBlock.jsx     # Code block with copy functionality
│   │   └── ImageViewer.jsx   # Image viewer with lightbox
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## Technologies Used

- React 18
- Vite
- React Router
- React Syntax Highlighter
- Lucide React (icons)
