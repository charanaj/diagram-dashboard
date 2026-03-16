# Diagram Dashboard

A React dashboard for uploading and inspecting circuit diagrams with a component panel.

## Features

- **Upload Diagram** — drag & drop or click to upload PNG/JPG images
- **Diagram Viewer** — zoom in/out, reset view, and drag to pan
- **Components Panel** — sidebar listing detected components with highlight on click
- **Responsive Layout** — desktop two-column view stacks vertically on tablet/mobile

## Tech Stack

- React 18 (functional components + hooks)
- CSS (custom properties, no external UI library)
- Mock API via `src/services/api.js`

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── UploadBox/         # Upload & drag-drop with preview
│   ├── DiagramViewer/     # Zoomable/pannable image viewer
│   └── ComponentList/     # Sidebar with selectable components
├── pages/
│   └── Dashboard/         # Main page layout
└── services/
    └── api.js             # Mock fetchComponents()
```

## Usage

1. Click the upload area or drag a PNG/JPG diagram onto it
2. The image appears in the viewer — scroll to zoom, drag to pan
3. Click any component in the sidebar to highlight it (shown in viewer badge)
4. Use zoom controls or click the zoom % display to reset the view
5. Click **Replace** to swap the current diagram
