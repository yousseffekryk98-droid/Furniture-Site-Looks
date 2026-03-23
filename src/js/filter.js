/**
 * Filter functionality for product collection
 */

export function setFilter(btn) {
  btn.closest('.filter-row').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

export function setColor(dot) {
  dot.closest('.color-dots').querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  dot.classList.add('active');
}
