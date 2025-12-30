<template>
  <div class="work-order-page">
    <div class="page-header">
      <h1>Work Order Master</h1>
      <button class="btn-primary" @click="showForm = !showForm">
        {{ showForm ? 'Cancel' : 'Create Work Order' }}
      </button>
    </div>

    <!-- Form Section -->
    <div v-if="showForm" class="form-section">
      <div class="form-card">
        <h3>{{ editingId ? 'Edit Work Order' : 'Create Work Order' }}</h3>
        <form @submit.prevent="handleSave">
          <div class="form-group">
            <label>Order ID:</label>
            <input v-model="form.orderId" type="text" placeholder="e.g., WO-001" required>
          </div>
          <div class="form-group">
            <label>Description:</label>
            <textarea v-model="form.description" placeholder="Order description" required></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Status:</label>
              <select v-model="form.status" required>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div class="form-group">
              <label>Priority:</label>
              <select v-model="form.priority" required>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Due Date:</label>
            <input v-model="form.dueDate" type="date" required>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn-submit">{{ editingId ? 'Update' : 'Create' }}</button>
            <button type="button" class="btn-cancel" @click="resetForm">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <div class="content-section">
      <div v-if="workOrders.length === 0" class="empty-state">
        No work orders found. Create your first work order!
      </div>
      <div v-else class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>DESCRIPTION</th>
              <th>STATUS</th>
              <th>PRIORITY</th>
              <th>DUE DATE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in workOrders" :key="order.id" class="table-row">
              <td>{{ order.orderId }}</td>
              <td>{{ order.description }}</td>
              <td>
                <span :class="['badge', `badge-${order.status}`]">
                  {{ order.status }}
                </span>
              </td>
              <td>
                <span :class="['priority', `priority-${order.priority}`]">
                  {{ order.priority }}
                </span>
              </td>
              <td>{{ order.dueDate }}</td>
              <td class="actions">
                <button class="btn-sm edit" @click="handleEdit(order)">Edit</button>
                <button class="btn-sm delete" @click="handleDelete(order.id)">Delete</button>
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

const workOrders = ref([])
const showForm = ref(false)
const editingId = ref(null)
const form = ref({
  orderId: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: ''
})

const loadWorkOrders = async () => {
  try {
    const response = await fetch('/api/work-orders')
    const data = await response.json()
    workOrders.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error loading work orders:', error)
  }
}

const handleSave = async () => {
  try {
    if (editingId.value) {
      const response = await fetch(`/api/work-orders/${editingId.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      })
      if (response.ok) {
        await loadWorkOrders()
        resetForm()
      }
    } else {
      const response = await fetch('/api/work-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      })
      if (response.ok) {
        await loadWorkOrders()
        resetForm()
      }
    }
  } catch (error) {
    console.error('Error saving work order:', error)
  }
}

const handleEdit = (order) => {
  editingId.value = order.id
  form.value = { ...order }
  showForm.value = true
}

const handleDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this work order?')) return

  try {
    const response = await fetch(`/api/work-orders/${id}`, {
      method: 'DELETE'
    })
    if (response.ok) {
      await loadWorkOrders()
    }
  } catch (error) {
    console.error('Error deleting work order:', error)
  }
}

const resetForm = () => {
  form.value = {
    orderId: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: ''
  }
  editingId.value = null
  showForm.value = false
}

onMounted(() => {
  loadWorkOrders()
})
</script>

<style scoped>
.work-order-page {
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
  min-height: 80px;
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

.badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.badge-active {
  background: #C8E6C9;
  color: #2E7D32;
}

.badge-pending {
  background: #FFF9C4;
  color: #F57F17;
}

.badge-completed {
  background: #E8EAF6;
  color: #283593;
}

.priority {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.priority-high {
  background: #FFEBEE;
  color: #C62828;
}

.priority-medium {
  background: #FFF3E0;
  color: #E65100;
}

.priority-low {
  background: #F3E5F5;
  color: #6A1B9A;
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
