/**
 * Main entry point for TIPTOP website
 * Imports and initializes all functionality
 */

import { setFilter, setColor } from './filter.js';
import { setChairColor, setMaterial, setLeg } from './customizer.js';
import { initScrollAnimations } from './animations.js';

// Make functions globally available for HTML onclick handlers
window.setFilter = setFilter;
window.setColor = setColor;
window.setChairColor = setChairColor;
window.setMaterial = setMaterial;
window.setLeg = setLeg;

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
});
