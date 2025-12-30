<template>
  <form @submit.prevent="submitForm" class="item-form">
    <h3>{{ isEdit ? 'Edit Item' : 'Add New Item' }}</h3>
    
    <div class="form-group">
      <label for="name">Name:</label>
      <input 
        id="name" 
        v-model="form.name" 
        type="text" 
        placeholder="Item name"
        required
      >
    </div>

    <div class="form-group">
      <label for="description">Description:</label>
      <textarea 
        id="description" 
        v-model="form.description" 
        placeholder="Item description"
        required
      ></textarea>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="category">Category:</label>
        <input 
          id="category" 
          v-model="form.category" 
          type="text" 
          placeholder="Category"
          required
        >
      </div>

      <div class="form-group">
        <label for="price">Price:</label>
        <input 
          id="price" 
          v-model.number="form.price" 
          type="number" 
          placeholder="Price"
          step="0.01"
          required
        >
      </div>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ isEdit ? 'Update Item' : 'Add Item' }}
      </button>
      <button type="button" class="btn btn-secondary" @click="resetForm">
        Cancel
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  isEdit: {
    type: Boolean,
    default: false
  },
  item: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = ref({
  name: '',
  description: '',
  category: '',
  price: 0
})

watch(() => props.item, (newItem) => {
  if (newItem) {
    form.value = { ...newItem }
  }
}, { immediate: true })

const submitForm = () => {
  emit('submit', form.value)
  resetForm()
}

const resetForm = () => {
  form.value = {
    name: '',
    description: '',
    category: '',
    price: 0
  }
  emit('cancel')
}
</script>

<style scoped>
.item-form {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.item-form h3 {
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

label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

input,
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #0066cc;
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
}

textarea {
  min-height: 100px;
  resize: vertical;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: #0066cc;
  color: white;
}

.btn-primary:hover {
  background-color: #0052a3;
}

.btn-secondary {
  background-color: #e0e0e0;
  color: #333;
}

.btn-secondary:hover {
  background-color: #d0d0d0;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
