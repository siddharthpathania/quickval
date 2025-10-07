import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initGA } from "./utils/analytics";

// Initialize Google Analytics
console.log('🚀 Initializing app...');
try {
  initGA();
  console.log('✅ GA initialized');
} catch (error) {
  console.error('❌ GA error:', error);
}

try {
  const root = document.getElementById("root");
  console.log('✅ Root element found:', root);
  
  if (root) {
    createRoot(root).render(<App />);
    console.log('✅ React app rendered');
  } else {
    console.error('❌ Root element not found!');
  }
} catch (error) {
  console.error('❌ React render error:', error);
  // Show error on page
  document.body.innerHTML = `<div style="padding: 20px; background: red; color: white;">
    <h1>Error Loading App</h1>
    <pre>${error}</pre>
  </div>`;
}
