<template>
  <div class="item-list">
    <table class="items-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Description</th>
          <th>Category</th>
          <th>Price</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="items.length === 0">
          <td colspan="7" class="empty-state">
            No items found. Create your first item!
          </td>
        </tr>
        <tr v-for="item in items" :key="item.id" class="item-row">
          <td>{{ item.id }}</td>
          <td class="name-cell">{{ item.name }}</td>
          <td class="description-cell">{{ item.description }}</td>
          <td>
            <span class="badge">{{ item.category }}</span>
          </td>
          <td class="price-cell">${{ item.price.toFixed(2) }}</td>
          <td class="date-cell">{{ formatDate(item.createdAt) }}</td>
          <td class="actions-cell">
            <button 
              class="btn btn-sm btn-edit" 
              @click="emit('edit', item)"
            >
              Edit
            </button>
            <button 
              class="btn btn-sm btn-delete" 
              @click="emit('delete', item.id)"
            >
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['edit', 'delete'])

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<style scoped>
.item-list {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: auto;
}

.items-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

thead {
  background-color: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

th {
  padding: 15px;
  text-align: left;
  font-weight: 600;
  color: #333;
}

td {
  padding: 12px 15px;
  border-bottom: 1px solid #eee;
}

tbody tr:hover {
  background-color: #f9f9f9;
}

.name-cell {
  font-weight: 500;
  color: #0066cc;
}

.description-cell {
  color: #666;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.price-cell {
  font-weight: 600;
  color: #28a745;
}

.date-cell {
  color: #999;
  font-size: 12px;
}

.badge {
  display: inline-block;
  background-color: #e3f2fd;
  color: #0066cc;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.actions-cell {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-sm {
  padding: 5px 10px;
  font-size: 11px;
}

.btn-edit {
  background-color: #0066cc;
  color: white;
}

.btn-edit:hover {
  background-color: #0052a3;
}

.btn-delete {
  background-color: #dc3545;
  color: white;
}

.btn-delete:hover {
  background-color: #c82333;
}

.empty-state {
  text-align: center;
  padding: 40px 15px !important;
  color: #999;
}

@media (max-width: 768px) {
  .items-table {
    font-size: 12px;
  }
  
  th, td {
    padding: 8px 10px;
  }
  
  .description-cell {
    display: none;
  }
}
</style>
