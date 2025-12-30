<template>
  <div class="checklist-page">
    <div class="page-header">
      <h1>Checklist</h1>
      <button class="btn-primary" @click="showForm = !showForm">
        {{ showForm ? 'Cancel' : 'Create Checklist' }}
      </button>
    </div>

    <!-- Form Section -->
    <div v-if="showForm" class="form-section">
      <div class="form-card">
        <h3>{{ editingId ? 'Edit Checklist' : 'Create New Checklist' }}</h3>
        <form @submit.prevent="handleSave">
          <div class="form-group">
            <label>Checklist Name:</label>
            <input v-model="form.name" type="text" placeholder="e.g., Monthly Inspection" required>
          </div>
          <div class="form-group">
            <label>Status:</label>
            <select v-model="form.status" required>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div class="form-group">
            <label>Items (one per line):</label>
            <textarea v-model="itemsText" placeholder="Item 1&#10;Item 2&#10;Item 3" required></textarea>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn-submit">{{ editingId ? 'Update' : 'Create' }}</button>
            <button type="button" class="btn-cancel" @click="resetForm">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <div class="content-section">
      <div v-if="checklists.length === 0" class="empty-state">
        No checklists found. Create your first checklist!
      </div>
      <div v-else class="checklist-grid">
        <div class="checklist-card" v-for="checklist in checklists" :key="checklist.id">
          <div class="card-header">
            <h3>{{ checklist.name }}</h3>
            <span class="status" :class="checklist.status.toLowerCase().replace(' ', '-')">
              {{ checklist.status }}
            </span>
          </div>
          
          <div class="checklist-items">
            <div class="checklist-item" v-for="(item, idx) in checklist.items" :key="item.id">
              <input 
                type="checkbox" 
                :id="`item-${checklist.id}-${item.id}`" 
                :checked="item.completed"
                @change="toggleItem(checklist.id, idx)"
              />
              <label :for="`item-${checklist.id}-${item.id}`">{{ item.label }}</label>
            </div>
          </div>

          <div class="card-footer">
            <span class="progress">{{ calculateCompleted(checklist) }}/{{ checklist.items.length }} completed</span>
            <div class="actions">
              <button class="btn-sm edit" @click="handleEdit(checklist)">Edit</button>
              <button class="btn-sm delete" @click="handleDelete(checklist.id)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const checklists = ref([])
const showForm = ref(false)
const editingId = ref(null)
const itemsText = ref('')
const form = ref({
  name: '',
  status: 'Pending'
})

const calculateCompleted = (checklist) => {
  return checklist.items.filter(item => item.completed).length
}

const loadChecklists = async () => {
  try {
    const response = await fetch('/api/checklists')
    const data = await response.json()
    checklists.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error loading checklists:', error)
  }
}

const handleSave = async () => {
  try {
    const items = itemsText.value
      .split('\n')
      .filter(line => line.trim())
      .map((label, idx) => ({
        id: idx + 1,
        label: label.trim(),
        completed: false
      }))

    const dataToSave = {
      name: form.value.name,
      status: form.value.status,
      items: items,
      completed: 0
    }

    if (editingId.value) {
      const response = await fetch(`/api/checklists/${editingId.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave)
      })
      if (response.ok) {
        await loadChecklists()
        resetForm()
      }
    } else {
      const response = await fetch('/api/checklists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave)
      })
      if (response.ok) {
        await loadChecklists()
        resetForm()
      }
    }
  } catch (error) {
    console.error('Error saving checklist:', error)
  }
}

const handleEdit = (checklist) => {
  editingId.value = checklist.id
  form.value = { 
    name: checklist.name,
    status: checklist.status
  }
  itemsText.value = checklist.items.map(item => item.label).join('\n')
  showForm.value = true
}

const handleDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this checklist?')) return

  try {
    const response = await fetch(`/api/checklists/${id}`, {
      method: 'DELETE'
    })
    if (response.ok) {
      await loadChecklists()
    }
  } catch (error) {
    console.error('Error deleting checklist:', error)
  }
}

const toggleItem = async (checklistId, itemIdx) => {
  const checklist = checklists.value.find(c => c.id === checklistId)
  if (!checklist) return

  checklist.items[itemIdx].completed = !checklist.items[itemIdx].completed
  
  try {
    const response = await fetch(`/api/checklists/${checklistId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: checklist.name,
        status: checklist.status,
        items: checklist.items,
        completed: calculateCompleted(checklist)
      })
    })
    if (!response.ok) {
      checklist.items[itemIdx].completed = !checklist.items[itemIdx].completed
    }
  } catch (error) {
    console.error('Error updating item:', error)
    checklist.items[itemIdx].completed = !checklist.items[itemIdx].completed
  }
}

const resetForm = () => {
  form.value = {
    name: '',
    status: 'Pending'
  }
  itemsText.value = ''
  editingId.value = null
  showForm.value = false
}

onMounted(() => {
  loadChecklists()
})
</script>

<style scoped>
.checklist-page {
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

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
  font-size: 14px;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.3s ease;
}

.form-group textarea {
  min-height: 100px;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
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

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 14px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.content-section {
  background: transparent;
}

.checklist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 25px;
  animation: slideIn 0.4s ease;
}

.checklist-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #2196F3;
  transition: all 0.3s ease;
}

.checklist-card:hover {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.card-header h3 {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.status {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.status.pending {
  background: #FFF9C4;
  color: #F57F17;
}

.status.in-progress {
  background: #BBDEFB;
  color: #1565C0;
}

.status.completed {
  background: #C8E6C9;
  color: #2E7D32;
}

.checklist-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.checklist-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.checklist-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #2196F3;
  transition: all 0.2s ease;
}

.checklist-item label {
  flex: 1;
  cursor: pointer;
  color: #666;
  font-size: 14px;
  transition: all 0.2s ease;
}

.checklist-item input[type="checkbox"]:checked + label {
  text-decoration: line-through;
  color: #999;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.progress {
  font-size: 12px;
  color: #999;
  font-weight: 600;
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
  .checklist-grid {
    grid-template-columns: 1fr;
  }
}
</style>
