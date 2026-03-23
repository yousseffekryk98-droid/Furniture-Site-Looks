/**
 * Customizer functionality for chair color and material selection
 */

const basePrice = 2490;
let materialAdj = 0;

export function setChairColor(swatch) {
  swatch.closest('.swatch-row').querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  swatch.classList.add('active');
  const c1 = swatch.dataset.c1;
  const c2 = swatch.dataset.c2;
  document.getElementById('cg1').setAttribute('stop-color', c1);
  document.getElementById('cg2').setAttribute('stop-color', c2);
}

export function setMaterial(btn, adj) {
  btn.closest('.material-btns').querySelectorAll('.material-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  materialAdj = adj;
  updatePrice();
}

export function setLeg(btn, c1, c2) {
  btn.closest('.material-btns').querySelectorAll('.material-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('cl1').setAttribute('stop-color', c1);
  document.getElementById('cl2').setAttribute('stop-color', c2);
}

function updatePrice() {
  const total = basePrice + materialAdj;
  document.getElementById('custom-price').innerHTML = '$' + total.toLocaleString() + ' <span>starting from</span>';
}
