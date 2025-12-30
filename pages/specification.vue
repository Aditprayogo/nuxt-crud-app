<template>
  <div class="spec-page">
    <div class="page-header">
      <h1>Specification Groups</h1>
      <button class="btn-primary" @click="showForm = !showForm">
        {{ showForm ? 'Cancel' : 'Add New Group' }}
      </button>
    </div>

    <!-- Form Section -->
    <div v-if="showForm" class="form-section">
      <div class="form-card">
        <h3>{{ editingId ? 'Edit Specification Group' : 'Add New Specification Group' }}</h3>
        <form @submit.prevent="handleSave">
          <div class="form-group">
            <label>Name:</label>
            <input v-model="form.name" type="text" placeholder="Group name" required>
          </div>
          <div class="form-group">
            <label>Vessel:</label>
            <input v-model="form.vessel" type="text" placeholder="Vessel name" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Group No:</label>
              <input v-model="form.groupNo" type="text" placeholder="e.g., G-001" required>
            </div>
            <div class="form-group">
              <label>Sort Order:</label>
              <input v-model.number="form.sortOrder" type="number" placeholder="1" required>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn-submit">{{ editingId ? 'Update' : 'Save' }}</button>
            <button type="button" class="btn-cancel" @click="resetForm">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <div class="content-section">
      <div v-if="specifications.length === 0" class="empty-state">
        No specification groups found. Create your first group!
      </div>
      <div v-else class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>VESSEL</th>
              <th>GROUP NO</th>
              <th>SORT ORDER</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="spec in specifications" :key="spec.id" class="table-row">
              <td>{{ spec.name }}</td>
              <td>{{ spec.vessel }}</td>
              <td>{{ spec.groupNo }}</td>
              <td>{{ spec.sortOrder }}</td>
              <td class="actions">
                <button class="btn-sm edit" @click="handleEdit(spec)">Edit</button>
                <button class="btn-sm delete" @click="handleDelete(spec.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const specifications = ref([])
const showForm = ref(false)
const editingId = ref(null)
const form = ref({
  name: '',
  vessel: '',
  groupNo: '',
  sortOrder: 1
})

const loadSpecifications = async () => {
  try {
    const response = await fetch('/api/specifications')
    const data = await response.json()
    specifications.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error loading specifications:', error)
  }
}

const handleSave = async () => {
  try {
    if (editingId.value) {
      const response = await fetch(`/api/specifications/${editingId.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      })
      if (response.ok) {
        await loadSpecifications()
        resetForm()
      }
    } else {
      const response = await fetch('/api/specifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      })
      if (response.ok) {
        await loadSpecifications()
        resetForm()
      }
    }
  } catch (error) {
    console.error('Error saving specification:', error)
  }
}

const handleEdit = (spec) => {
  editingId.value = spec.id
  form.value = { ...spec }
  showForm.value = true
}

const handleDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this specification?')) return

  try {
    const response = await fetch(`/api/specifications/${id}`, {
      method: 'DELETE'
    })
    if (response.ok) {
      await loadSpecifications()
    }
  } catch (error) {
    console.error('Error deleting specification:', error)
  }
}

const resetForm = () => {
  form.value = {
    name: '',
    vessel: '',
    groupNo: '',
    sortOrder: 1
  }
  editingId.value = null
  showForm.value = false
}

onMounted(() => {
  loadSpecifications()
})
</script>

<style scoped>
.spec-page {
  max-width: 1200px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.page-header h1 {
  font-size: 28px;
  color: #333;
  margin: 0;
}

.btn-primary {
  padding: 12px 24px;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(33, 150, 243, 0.4);
}

.form-section {
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  animation: slideIn 0.4s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-card h3 {
  margin: 0 0 20px 0;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
  font-size: 14px;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #2196F3;
  box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-submit,
.btn-cancel {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-submit {
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: white;
}

.btn-submit:hover {
  background: linear-gradient(135deg, #1976D2, #1565C0);
  transform: translateY(-2px);
}

.btn-cancel {
  background: #e0e0e0;
  color: #333;
}

.btn-cancel:hover {
  background: #d0d0d0;
}

.content-section {
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 14px;
}

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.data-table thead {
  background: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

.data-table th {
  padding: 15px;
  text-align: left;
  color: #666;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.5px;
}

.data-table td {
  padding: 15px;
  border-bottom: 1px solid #eee;
  color: #333;
}

.table-row:hover {
  background: #f9f9f9;
}

.actions {
  display: flex;
  gap: 8px;
}

.btn-sm {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-sm.edit {
  background: #E3F2FD;
  color: #2196F3;
}

.btn-sm.edit:hover {
  background: #2196F3;
  color: white;
}

.btn-sm.delete {
  background: #FFEBEE;
  color: #F44336;
}

.btn-sm.delete:hover {
  background: #F44336;
  color: white;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .data-table {
    font-size: 12px;
  }

  .data-table th,
  .data-table td {
    padding: 10px;
  }
}
</style>
