import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// The build bakes static fallback content (and matching JSON-LD) into some pages for
// crawlers that don't run JavaScript. Drop it before React renders, so the live page
// doesn't carry two copies of the same structured data.
document.querySelectorAll("[data-prerender]").forEach((node) => node.remove());

createRoot(document.getElementById("root")!).render(<App />);
