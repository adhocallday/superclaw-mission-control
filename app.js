// app.js - Mission Control Script

async function loadHierarchy() {
  // Placeholder to load HIERARCHY.md
  console.log('Loading hierarchy...');
  // Simulate fetch
  const hierarchy = await fetch('/HIERARCHY.md').then(res => res.text());
  document.getElementById('hierarchy').innerText = hierarchy;
}

async function loadModelRouting() {
  // Placeholder to load MODEL_ROUTING.md
  console.log('Loading model routing...');
  const routing = await fetch('/MODEL_ROUTING.md').then(res => res.text());
  // Display in UI
  const div = document.createElement('div');
  div.innerText = routing;
  document.body.appendChild(div);
}

loadHierarchy();
loadModelRouting();

console.log('Mission Control App Initialized with Monitoring');

