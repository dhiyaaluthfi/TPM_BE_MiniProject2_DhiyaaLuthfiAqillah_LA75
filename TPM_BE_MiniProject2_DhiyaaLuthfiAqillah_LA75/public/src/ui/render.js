// =====================================================
// render.js - Semua yang berhubungan dengan tampilan (DOM)
// Aman dari XSS: memakai createElement + textContent
// =====================================================
import { bintang, formatTanggal, hitungRasio } from '../utils/helpers.js';

const $ = (selector) => document.querySelector(selector);

const createEl = (tag, className = '', text = '') => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
};

// ---------- Dropdown Metode ----------
export const populateMethodOptions = (methods) => {
  const select = $('#methodId');
  select.replaceChildren();

  const placeholder = createEl('option', '', '-- Pilih metode --');
  placeholder.value = '';
  select.append(placeholder);

  methods.forEach((m) => {
    const opt = createEl('option', '', m.name);
    opt.value = String(m.id);
    select.append(opt);
  });
};

// ---------- Daftar seduhan ----------
const buildCard = (brew, handlers) => {
  const { id, namaBiji, asal, method, barista, tanggal, dosis, air, suhu, rating, catatan } = brew;
  const metodeName = method?.name || '-';

  const card = createEl('article', 'brew-card');
  card.dataset.id = id;

  const head = createEl('div', 'brew-head');
  head.append(createEl('h3', 'brew-title', namaBiji), createEl('span', 'badge', metodeName));

  const stars = createEl('div', 'stars', bintang(rating));
  stars.setAttribute('aria-label', `Rating ${rating} dari 5`);

  const origin = createEl('p', 'brew-origin', `${asal} • ${barista} • ${formatTanggal(tanggal)}`);

  const specs = createEl('ul', 'specs');
  [
    ['Dosis', `${dosis} g`],
    ['Air', `${air} ml`],
    ['Suhu', `${suhu} °C`],
    ['Rasio', hitungRasio(dosis, air)],
  ].forEach(([label, value]) => {
    const li = createEl('li');
    li.append(createEl('span', 'spec-label', label), createEl('strong', 'spec-value', value));
    specs.append(li);
  });

  const note = createEl('p', 'brew-note', catatan ? `“${catatan}”` : 'Tanpa catatan rasa.');

  const actions = createEl('div', 'brew-actions');
  const btnEdit = createEl('button', 'btn btn-ghost', 'Edit');
  btnEdit.type = 'button';
  btnEdit.addEventListener('click', () => handlers.onEdit(id));
  const btnDelete = createEl('button', 'btn btn-danger', 'Hapus');
  btnDelete.type = 'button';
  btnDelete.addEventListener('click', () => handlers.onDelete(id));
  actions.append(btnEdit, btnDelete);

  card.append(head, stars, origin, specs, note, actions);
  return card;
};

export const renderBrewList = (brews, handlers) => {
  const list = $('#brew-list');
  list.replaceChildren();

  $('#empty-state').hidden = brews.length > 0;
  brews.forEach((brew) => list.append(buildCard(brew, handlers)));
};

// ---------- Statistik ----------
export const renderStats = ({ total, avgRating, favMetode }) => {
  $('#stat-total').textContent = total;
  $('#stat-rating').textContent = total ? avgRating.toFixed(1) : '0.0';
  $('#stat-metode').textContent = favMetode;
};

// ---------- Form ----------
export const clearErrors = () => {
  document.querySelectorAll('.error-msg').forEach((el) => {
    el.textContent = '';
  });
  document.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
};

export const showErrors = (errors) => {
  clearErrors();
  Object.entries(errors).forEach(([field, message]) => {
    const target = document.getElementById(`err-${field}`);
    const input = document.getElementById(field);
    if (target) target.textContent = message;
    if (input) input.classList.add('invalid');
  });
};

export const fillForm = (values) => {
  Object.entries(values).forEach(([key, value]) => {
    const input = document.getElementById(key);
    if (input) input.value = value ?? '';
  });
};

export const setFormMode = (isEditing) => {
  $('#form-title').textContent = isEditing ? 'Edit Seduhan' : 'Catat Seduhan Baru';
  $('#btn-submit').textContent = isEditing ? 'Simpan Perubahan' : 'Simpan Seduhan';
  $('#btn-cancel').hidden = !isEditing;
};

export const resetForm = () => {
  $('#brew-form').reset();
  $('#editId').value = '';
  $('#tanggal').value = new Date().toISOString().slice(0, 10);
  clearErrors();
  setFormMode(false);
};

// ---------- Loading & Toast ----------
export const setLoading = (isLoading, message = 'Memuat...') => {
  $('#loading').hidden = !isLoading;
  $('#loading-text').textContent = message;
  $('#btn-submit').disabled = isLoading;
};

let toastTimer;
export const showToast = (message, type = 'success') => {
  const toast = $('#toast');
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
};
