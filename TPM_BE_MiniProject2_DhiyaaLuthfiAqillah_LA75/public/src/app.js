// =====================================================
// app.js - Entry point: menghubungkan REST API dan tampilan (render)
// =====================================================
import {
  fetchMethods,
  fetchBrews,
  createBrew,
  updateBrew,
  deleteBrew,
} from './api/brewApi.js';
import { parseFormData, validateBrew, computeStats } from './utils/helpers.js';
import {
  populateMethodOptions,
  renderBrewList,
  renderStats,
  showErrors,
  fillForm,
  setFormMode,
  resetForm,
  setLoading,
  showToast,
} from './ui/render.js';

const form = document.querySelector('#brew-form');
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const forceErrorBox = document.querySelector('#force-error');

let currentBrews = [];

// ---------- Muat ulang data dari REST API ----------
const loadBrews = async () => {
  try {
    setLoading(true, 'Menyinkronkan data dengan server...');
    currentBrews = await fetchBrews({
      search: searchInput.value,
      sort: sortSelect.value,
    });
    renderBrewList(currentBrews, { onEdit: handleEdit, onDelete: handleDelete });
    renderStats(computeStats(currentBrews));
  } catch (error) {
    showToast(error.message || 'Gagal memuat data dari server.', 'error');
  } finally {
    setLoading(false);
  }
};

// ---------- Handler: Tambah / Edit ----------
const handleSubmit = async (event) => {
  event.preventDefault();

  const data = parseFormData(form);
  const errors = validateBrew(data);
  if (Object.keys(errors).length > 0) {
    showErrors(errors);
    return;
  }

  const editId = document.querySelector('#editId').value;
  const action = editId ? 'memperbarui' : 'menyimpan';

  try {
    setLoading(true, `Sedang ${action} seduhan ke database...`);
    const opts = { forceError: forceErrorBox.checked };

    if (editId) {
      await updateBrew(editId, data, opts);
      showToast('Seduhan berhasil diperbarui ☕');
    } else {
      await createBrew(data, opts);
      showToast('Seduhan baru tersimpan ke database ☕');
    }

    resetForm();
    await loadBrews();
  } catch (error) {
    if (error.errors) showErrors(error.errors);
    showToast(error.message, 'error');
  } finally {
    setLoading(false);
  }
};

// ---------- Handler: Edit (isi form) ----------
function handleEdit(id) {
  const brew = currentBrews.find((b) => b.id === id);
  if (!brew) return;
  const { id: brewId, createdAt, updatedAt, method, ...fields } = brew;
  fillForm({ ...fields, editId: brewId });
  setFormMode(true);
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- Handler: Hapus ----------
async function handleDelete(id) {
  const brew = currentBrews.find((b) => b.id === id);
  if (!brew) return;
  if (!window.confirm(`Hapus catatan "${brew.namaBiji}"?`)) return;

  try {
    setLoading(true, 'Menghapus seduhan dari database...');
    await deleteBrew(id, { forceError: forceErrorBox.checked });
    showToast('Catatan berhasil dihapus.');
    await loadBrews();
  } catch (error) {
    showToast(error.message, 'error');
  } finally {
    setLoading(false);
  }
}

// ---------- Debounce pencarian ----------
let searchTimer;
const handleSearch = () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadBrews, 250);
};

// ---------- Inisialisasi ----------
const init = async () => {
  resetForm();
  try {
    setLoading(true, 'Menghubungkan ke server Jurnal Seduh...');
    const methods = await fetchMethods();
    populateMethodOptions(methods);
  } catch (error) {
    showToast('Gagal memuat daftar metode seduh.', 'error');
  }
  await loadBrews();
};

form.addEventListener('submit', handleSubmit);
document.querySelector('#btn-cancel').addEventListener('click', resetForm);
searchInput.addEventListener('input', handleSearch);
sortSelect.addEventListener('change', loadBrews);

init();
