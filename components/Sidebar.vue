<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo">
        <div class="logo-icon">🚢</div>
        <span class="logo-text">Dry Dock</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <NuxtLink 
        to="/" 
        class="nav-item"
        :class="{ active: $route.path === '/' }"
      >
        <span class="nav-icon">📊</span>
        <span class="nav-label">Dashboard</span>
      </NuxtLink>

      <NuxtLink 
        to="/items" 
        class="nav-item"
        :class="{ active: $route.path === '/items' }"
      >
        <span class="nav-icon">📋</span>
        <span class="nav-label">Item Manager</span>
      </NuxtLink>

      <NuxtLink 
        to="/specification" 
        class="nav-item"
        :class="{ active: $route.path === '/specification' }"
      >
        <span class="nav-icon">⚙️</span>
        <span class="nav-label">Specification Groups</span>
      </NuxtLink>

      <NuxtLink 
        to="/work-order" 
        class="nav-item"
        :class="{ active: $route.path === '/work-order' }"
      >
        <span class="nav-icon">🔧</span>
        <span class="nav-label">Work Order Master</span>
      </NuxtLink>

      <NuxtLink 
        to="/checklist" 
        class="nav-item"
        :class="{ active: $route.path === '/checklist' }"
      >
        <span class="nav-icon">✓</span>
        <span class="nav-label">Checklist</span>
      </NuxtLink>
    </nav>
  </aside>
</template>

<script setup>
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: 240px;
  height: 100vh;
  background: linear-gradient(180deg, #2196F3 0%, #1976D2 100%);
  color: white;
  overflow-y: auto;
  z-index: 100;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

.sidebar-header {
  padding: 25px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.logo-icon {
  font-size: 28px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
}

.sidebar-nav {
  padding: 20px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 14px 20px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.nav-item:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
  border-left-color: white;
}

.nav-item.active {
  color: white;
  background: rgba(255, 255, 255, 0.15);
  border-left-color: #FFD54F;
  font-weight: 500;
}

.nav-icon {
  font-size: 20px;
  min-width: 20px;
}

.nav-label {
  font-size: 14px;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .sidebar {
    width: 60px;
  }

  .logo-text {
    display: none;
  }

  .nav-label {
    display: none;
  }

  .sidebar-header {
    text-align: center;
  }
}
</style>
