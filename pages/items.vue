<template>
  <div class="items-page">
    <div class="page-header">
      <h1>Item Manager</h1>
      <button class="btn-primary" @click="showForm = !showForm">
        {{ showForm ? 'Cancel' : 'Add New Item' }}
      </button>
    </div>

    <!-- Add/Edit Form -->
    <div v-if="showForm" class="form-section">
      <h2>{{ editingId ? 'Edit Item' : 'Add New Item' }}</h2>
      <ItemForm
        :item="currentItem"
        @submit="handleSave"
        @cancel="handleCancel"
        :is-edit="!!editingId"
      />
    </div>

    <!-- Items List -->
    <div class="list-section">
      <h2>Items List</h2>
      <ItemList
        :items="items"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ItemForm from '~/components/ItemForm.vue'
import ItemList from '~/components/ItemList.vue'

const items = ref([])
const showForm = ref(false)
const editingId = ref(null)

const currentItem = computed(() => {
  if (!editingId.value) {
    return { name: '', description: '', category: '', price: '' }
  }
  return items.value.find(i => i.id === editingId.value) || {}
})

const loadItems = async () => {
  try {
    const response = await fetch('/api/items')
    const data = await response.json()
    items.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error loading items:', error)
  }
}

const handleSave = async (itemData) => {
  try {
    if (editingId.value) {
      // Update item
      const response = await fetch(`/api/items/${editingId.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemData)
      })
      if (response.ok) {
        await loadItems()
        showForm.value = false
        editingId.value = null
      }
    } else {
      // Create new item
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemData)
      })
      if (response.ok) {
        await loadItems()
        showForm.value = false
      }
    }
  } catch (error) {
    console.error('Error saving item:', error)
  }
}

const handleEdit = (item) => {
  editingId.value = item.id
  showForm.value = true
}

const handleCancel = () => {
  showForm.value = false
  editingId.value = null
}

const handleDelete = async (itemId) => {
  if (!confirm('Are you sure you want to delete this item?')) return

  try {
    const response = await fetch(`/api/items/${itemId}`, {
      method: 'DELETE'
    })
    if (response.ok) {
      await loadItems()
    }
  } catch (error) {
    console.error('Error deleting item:', error)
  }
}

onMounted(() => {
  loadItems()
})
</script>

<style scoped>
.items-page {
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

.form-section,
.list-section {
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.form-section h2,
.list-section h2 {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 0;
}
</style>
