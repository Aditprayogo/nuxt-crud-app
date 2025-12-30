<template>
  <div class="dashboard-page">
    <div class="page-header">
      <div class="header-content">
        <h1>Dashboard</h1>
        <p class="greeting">Welcome back! Here's your daily overview.</p>
      </div>
      <div class="header-actions">
        <button class="btn-secondary" @click="refreshDashboard" :disabled="isLoading">
          <span v-if="!isLoading">🔄 Refresh</span>
          <span v-else>Loading...</span>
        </button>
      </div>
    </div>

    <!-- Summary Stats -->
    <div class="summary-stats">
      <div class="stat-box" v-for="stat in stats" :key="stat.id" :style="{ borderLeftColor: stat.color }">
        <div class="stat-icon">{{ stat.icon }}</div>
        <div class="stat-info">
          <span class="stat-label">{{ stat.label }}</span>
          <span class="stat-value">{{ stat.value }}</span>
        </div>
        <div class="stat-trend" :class="stat.trend > 0 ? 'positive' : 'negative'">
          {{ stat.trend > 0 ? '↑' : '↓' }} {{ Math.abs(stat.trend) }}%
        </div>
      </div>
    </div>

    <!-- Quotes Pending Approval -->
    <section class="dashboard-section">
      <div class="section-header">
        <h2>Quotes Pending Approval</h2>
        <button class="btn-sm" @click="toggleQuotesExpand">
          {{ quotesExpanded ? '⌃' : '⌄' }}
        </button>
      </div>
      <div v-show="quotesExpanded" class="cards-grid">
        <div class="stat-card interactive" 
             v-for="quote in quotes" 
             :key="quote.id"
             @mouseenter="hoveredCard = quote.id"
             @mouseleave="hoveredCard = null"
             :class="{ hovered: hoveredCard === quote.id }">
          <div class="card-header">
            <span class="card-label">{{ quote.name }}</span>
            <span class="card-count animated">{{ quote.count }}</span>
          </div>
          <div class="card-items">
            <div class="item-placeholder" v-for="i in 3" :key="i">
              <div class="item-title">Title...</div>
              <div class="item-desc">Description...</div>
            </div>
          </div>
          <button class="card-action" @click="handleQuoteAction(quote)">View Details →</button>
        </div>
      </div>
    </section>

    <!-- Pending Yard Quotes -->
    <section class="dashboard-section">
      <div class="section-header">
        <h2>Pending Yard Quotes</h2>
        <button class="btn-sm" @click="toggleYardExpand">
          {{ yardExpanded ? '⌃' : '⌄' }}
        </button>
      </div>
      <div v-show="yardExpanded" class="cards-grid">
        <div class="stat-card interactive" 
             v-for="quote in quotes" 
             :key="quote.id"
             @mouseenter="hoveredCard = quote.id"
             @mouseleave="hoveredCard = null"
             :class="{ hovered: hoveredCard === quote.id }">
          <div class="card-header">
            <span class="card-label">{{ quote.name }}</span>
            <span class="card-count animated">{{ quote.count }}</span>
          </div>
          <div class="card-items">
            <div class="item-placeholder" v-for="i in 3" :key="i">
              <div class="item-title">Title...</div>
              <div class="item-desc">Description...</div>
            </div>
          </div>
          <button class="card-action" @click="handleQuoteAction(quote)">View Details →</button>
        </div>
      </div>
    </section>

    <!-- Jobs Awaiting Dock -->
    <section class="dashboard-section">
      <div class="section-header">
        <h2>Jobs Awaiting Dock</h2>
        <div class="section-controls">
          <input 
            v-model="jobSearch" 
            type="text" 
            placeholder="Search jobs..."
            class="search-input"
          >
          <button class="btn-sm" @click="toggleJobsExpand">
            {{ jobsExpanded ? '⌃' : '⌄' }}
          </button>
        </div>
      </div>
      <div v-show="jobsExpanded" class="jobs-grid">
        <div class="job-card interactive" 
             v-for="job in filteredJobs" 
             :key="job.id"
             @click="selectJob = job.id"
             :class="{ selected: selectJob === job.id }">
          <div class="job-icon">{{ job.icon }}</div>
          <h3>{{ job.title }}</h3>
          <p>{{ job.description }}</p>
          <span class="job-date">{{ job.date }}</span>
          <div class="job-priority" :class="`priority-${job.priority}`">
            {{ job.priority }}
          </div>
        </div>
      </div>
      <div v-if="filteredJobs.length === 0 && jobSearch" class="empty-state">
        No jobs found matching "{{ jobSearch }}"
      </div>
    </section>

    <!-- Specification Groups -->
    <section class="dashboard-section">
      <div class="section-header">
        <h2>Specification Groups</h2>
        <button class="btn-sm" @click="toggleSpecsExpand">
          {{ specsExpanded ? '⌃' : '⌄' }}
        </button>
      </div>
      <div v-show="specsExpanded">
        <div v-if="specifications.length === 0" class="empty-state">
          No specification groups found
        </div>
        <div v-else class="spec-table">
          <div class="spec-header">
            <span>Name</span>
            <span>Vessel</span>
            <span>Group No</span>
            <span>Sort Order</span>
          </div>
          <div v-for="spec in specifications" :key="spec.id" class="spec-row">
            <span>{{ spec.name }}</span>
            <span>{{ spec.vessel }}</span>
            <span class="spec-badge">{{ spec.groupNo }}</span>
            <span class="spec-number">{{ spec.sortOrder }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Work Orders -->
    <section class="dashboard-section">
      <div class="section-header">
        <h2>Work Orders Overview</h2>
        <button class="btn-sm" @click="toggleOrdersExpand">
          {{ ordersExpanded ? '⌃' : '⌄' }}
        </button>
      </div>
      <div v-show="ordersExpanded">
        <div v-if="workOrders.length === 0" class="empty-state">
          No work orders found
        </div>
        <div v-else class="work-orders-grid">
          <div v-for="order in workOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <span class="order-id">{{ order.orderId }}</span>
              <span :class="['order-status', `status-${order.status}`]">{{ order.status }}</span>
            </div>
            <p class="order-desc">{{ order.description }}</p>
            <div class="order-footer">
              <span :class="['order-priority', `priority-${order.priority}`]">{{ order.priority }}</span>
              <span class="order-date">{{ order.dueDate }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Charts Section -->
    <section class="dashboard-section">
      <div class="charts-row">
        <div class="chart-box">
          <h3>Active Dry Docks</h3>
          <div class="pie-chart">
            <div class="pie-circle" @click="toggleChartInteractive"></div>
            <div v-if="chartInteractive" class="chart-stats">
              <div class="chart-stat">
                <span class="stat-percent">45%</span>
                <span class="stat-label">Planning</span>
              </div>
              <div class="chart-stat">
                <span class="stat-percent">35%</span>
                <span class="stat-label">In Progress</span>
              </div>
              <div class="chart-stat">
                <span class="stat-percent">20%</span>
                <span class="stat-label">Completed</span>
              </div>
            </div>
          </div>
          <div class="chart-legend">
            <div class="legend-item" v-for="(item, idx) in chartLegend" :key="idx" @click="toggleLegendItem(idx)">
              <span class="legend-color" :style="{ backgroundColor: item.color, opacity: item.visible ? 1 : 0.3 }"></span>
              <span>{{ item.label }}</span>
            </div>
          </div>
        </div>

        <div class="chart-box">
          <h3>Costs</h3>
          <div class="bar-chart" @click="toggleBarAnimation">
            <div class="bar-group" v-for="(bar, i) in 3" :key="i" :class="{ animated: animateBars }">
              <div class="bar" :style="{ height: (30 + i * 20) + '%' }" :title="`Q${i+1}: $${(30 + i * 20) * 1000}`"></div>
              <div class="bar" :style="{ height: (40 + i * 15) + '%' }" :title="`Q${i+1}: $${(40 + i * 15) * 1000}`"></div>
              <div class="bar" :style="{ height: (50 + i * 10) + '%' }" :title="`Q${i+1}: $${(50 + i * 10) * 1000}`"></div>
            </div>
          </div>
          <p class="chart-hint">Click to animate • Hover bars for values</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const isLoading = ref(false)
const hoveredCard = ref(null)
const selectJob = ref(null)
const chartInteractive = ref(false)
const animateBars = ref(false)
const jobSearch = ref('')
const quotesExpanded = ref(true)
const yardExpanded = ref(true)
const jobsExpanded = ref(true)
const specsExpanded = ref(true)
const ordersExpanded = ref(true)

const stats = ref([
  { id: 1, label: 'Total Quotes', value: 28, icon: '📋', color: '#2196F3', trend: 12 },
  { id: 2, label: 'Pending Approval', value: 8, icon: '⏳', color: '#FF9800', trend: -5 },
  { id: 3, label: 'Active Jobs', value: 15, icon: '⚙️', color: '#4CAF50', trend: 8 },
  { id: 4, label: 'Completed', value: 42, icon: '✓', color: '#8BC34A', trend: 25 }
])

const quotes = ref([
  { id: 1, name: 'Kementerian Negara 1', count: 4 },
  { id: 2, name: 'Kementerian Negara 2', count: 2 },
  { id: 3, name: 'Kementerian Negara 3', count: 3 },
  { id: 4, name: 'Kementerian Negara 4', count: 1 }
])

const jobs = ref([
  { id: 1, title: '2 Monthly drills of Emergency Engine', date: 'DPM-JAN-2025', description: 'Monthly emergency drills', icon: '🔧', priority: 'high' },
  { id: 2, title: '3 Monthly Routine Check and Inspection & Maint...', date: 'OPM-JAN-2025', description: 'Routine maintenance check', icon: '📋', priority: 'medium' },
  { id: 3, title: '3 Month Routine Check and Inspection & Maint...', date: 'OPM-JAN-2025', description: 'Routine maintenance', icon: '🔍', priority: 'medium' },
  { id: 4, title: 'Existing Map', date: 'DIS-JAN-2025', description: 'Map update task', icon: '🗺️', priority: 'low' },
  { id: 5, title: 'Job Job 5', date: 'JOB-JAN-2025', description: 'Additional job task', icon: '📦', priority: 'low' }
])

const chartLegend = ref([
  { label: 'Planning', color: '#42A5F5', visible: true },
  { label: 'In Progress', color: '#66BB6A', visible: true },
  { label: 'Completed', color: '#FFA726', visible: true }
])

const specifications = ref([])
const workOrders = ref([])

const filteredJobs = computed(() => {
  if (!jobSearch.value) return jobs.value
  return jobs.value.filter(job => 
    job.title.toLowerCase().includes(jobSearch.value.toLowerCase()) ||
    job.description.toLowerCase().includes(jobSearch.value.toLowerCase())
  )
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

const loadWorkOrders = async () => {
  try {
    const response = await fetch('/api/work-orders')
    const data = await response.json()
    workOrders.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error loading work orders:', error)
  }
}

const refreshDashboard = async () => {
  isLoading.value = true
  await Promise.all([loadSpecifications(), loadWorkOrders()])
  await new Promise(resolve => setTimeout(resolve, 1500))
  isLoading.value = false
}

const toggleQuotesExpand = () => {
  quotesExpanded.value = !quotesExpanded.value
}

const toggleYardExpand = () => {
  yardExpanded.value = !yardExpanded.value
}

const toggleJobsExpand = () => {
  jobsExpanded.value = !jobsExpanded.value
}

const toggleSpecsExpand = () => {
  specsExpanded.value = !specsExpanded.value
}

const toggleOrdersExpand = () => {
  ordersExpanded.value = !ordersExpanded.value
}

const toggleChartInteractive = () => {
  chartInteractive.value = !chartInteractive.value
}

const toggleBarAnimation = () => {
  animateBars.value = !animateBars.value
}

const toggleLegendItem = (idx) => {
  chartLegend.value[idx].visible = !chartLegend.value[idx].visible
}

const handleQuoteAction = (quote) => {
  console.log('View details for:', quote.name)
}

onMounted(() => {
  loadSpecifications()
  loadWorkOrders()
})
</script>

<style scoped>
.dashboard-page {
  max-width: 1400px;
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 30px;
}

.header-content h1 {
  font-size: 28px;
  color: #333;
  margin: 0 0 5px 0;
}

.greeting {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.btn-secondary {
  padding: 10px 20px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-secondary:hover:not(:disabled) {
  background: #f5f5f5;
  border-color: #999;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.btn-secondary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-sm {
  padding: 5px 10px;
  background: transparent;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s ease;
}

.btn-sm:hover {
  background: #f9f9f9;
  border-color: #999;
}

/* Summary Stats */
.summary-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 40px;
}

.stat-box {
  display: flex;
  align-items: center;
  gap: 15px;
  background: white;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #2196F3;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.stat-box:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  font-size: 32px;
}

.stat-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 12px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.stat-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  background: #f0f0f0;
}

.stat-trend.positive {
  color: #4CAF50;
  background: #E8F5E9;
}

.stat-trend.negative {
  color: #FF9800;
  background: #FFF3E0;
}

.dashboard-section {
  margin-bottom: 40px;
  animation: fadeIn 0.6s ease-in;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  font-size: 16px;
  color: #666;
  margin: 0;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.section-controls {
  display: flex;
  gap: 10px;
  align-items: center;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 13px;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #2196F3;
  box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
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

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #2196F3;
  transition: all 0.3s ease;
}

.stat-card.interactive {
  cursor: pointer;
  position: relative;
}

.stat-card.interactive:hover,
.stat-card.interactive.hovered {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  border-left-width: 6px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.card-label {
  font-size: 12px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
}

.card-count {
  background: #2196F3;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.card-count.animated {
  animation: pulse 0.6s ease;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.card-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 12px;
}

.item-placeholder {
  padding: 10px;
  background: #f9f9f9;
  border-radius: 4px;
  border-left: 3px solid #ddd;
  transition: all 0.2s ease;
}

.item-placeholder:hover {
  background: #f0f0f0;
  border-left-color: #2196F3;
}

.item-title {
  font-size: 12px;
  color: #333;
  margin-bottom: 4px;
}

.item-desc {
  font-size: 11px;
  color: #999;
}

.card-action {
  width: 100%;
  padding: 8px;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  opacity: 0;
  max-height: 0;
  overflow: hidden;
}

.stat-card.interactive.hovered .card-action,
.stat-card.interactive:hover .card-action {
  opacity: 1;
  max-height: 32px;
}

.card-action:hover {
  background: linear-gradient(135deg, #1976D2, #1565C0);
  transform: scale(1.02);
}

.jobs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  animation: slideIn 0.4s ease;
}

.job-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
}

.job-card.interactive {
  cursor: pointer;
}

.job-card.interactive:hover,
.job-card.interactive.selected {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  border-top: 3px solid #2196F3;
}

.job-icon {
  font-size: 32px;
  margin-bottom: 10px;
  transition: transform 0.3s ease;
}

.job-card:hover .job-icon {
  transform: scale(1.2) rotate(5deg);
}

.job-card h3 {
  font-size: 14px;
  color: #333;
  margin: 10px 0;
  margin-top: 10px;
}

.job-card p {
  font-size: 12px;
  color: #999;
  margin: 8px 0;
}

.job-date {
  display: inline-block;
  font-size: 11px;
  color: #666;
  background: #f0f0f0;
  padding: 4px 8px;
  border-radius: 4px;
  margin-top: 8px;
}

.job-priority {
  display: inline-block;
  margin-top: 10px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.job-priority.priority-high {
  background: #FFEBEE;
  color: #C62828;
}

.job-priority.priority-medium {
  background: #FFF3E0;
  color: #E65100;
}

.job-priority.priority-low {
  background: #E8F5E9;
  color: #2E7D32;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 14px;
}

.spec-table {
  background: white;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  animation: slideIn 0.4s ease;
}

.spec-header {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 1fr;
  gap: 15px;
  background: #f5f5f5;
  padding: 15px;
  font-weight: 600;
  font-size: 12px;
  color: #666;
  text-transform: uppercase;
  border-bottom: 1px solid #ddd;
}

.spec-row {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 1fr;
  gap: 15px;
  padding: 12px 15px;
  border-bottom: 1px solid #eee;
  align-items: center;
  transition: all 0.2s ease;
}

.spec-row:hover {
  background: #f9f9f9;
}

.spec-badge {
  background: #E3F2FD;
  color: #2196F3;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.spec-number {
  font-weight: 600;
  color: #333;
}

.work-orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
  animation: slideIn 0.4s ease;
}

.order-card {
  background: white;
  border-radius: 6px;
  padding: 15px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-left: 4px solid #FF9800;
}

.order-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.order-id {
  font-weight: 600;
  color: #333;
  font-size: 13px;
}

.order-status {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
}

.order-status.status-active {
  background: #C8E6C9;
  color: #2E7D32;
}

.order-status.status-pending {
  background: #FFF9C4;
  color: #F57F17;
}

.order-status.status-completed {
  background: #E8EAF6;
  color: #283593;
}

.order-desc {
  font-size: 13px;
  color: #666;
  margin: 8px 0;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #eee;
}

.order-priority {
  display: inline-block;
  padding: 3px 6px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
}

.order-priority.priority-high {
  background: #FFEBEE;
  color: #C62828;
}

.order-priority.priority-medium {
  background: #FFF3E0;
  color: #E65100;
}

.order-priority.priority-low {
  background: #F3E5F5;
  color: #6A1B9A;
}

.order-date {
  font-size: 12px;
  color: #999;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.chart-box {
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.chart-box:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.chart-box h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 20px;
  margin-top: 0;
}

.pie-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 30px 0;
}

.pie-circle {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: conic-gradient(
    #42A5F5 0deg 120deg,
    #66BB6A 120deg 240deg,
    #FFA726 240deg 360deg
  );
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
}

.pie-circle:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.chart-stats {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.chart-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  animation: fadeIn 0.3s ease;
}

.stat-percent {
  font-size: 18px;
  font-weight: 700;
  color: #2196F3;
}

.chart-legend {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
}

.legend-item:hover {
  color: #333;
  transform: translateX(4px);
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  transition: all 0.2s ease;
}

.legend-item:hover .legend-color {
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
}

.bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 200px;
  margin: 30px 0;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  gap: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.bar-chart:hover {
  background: #f0f0f0;
}

.bar-group {
  display: flex;
  gap: 6px;
  align-items: flex-end;
  height: 100%;
}

.bar-group.animated .bar {
  animation: barGrow 0.8s ease forwards;
}

@keyframes barGrow {
  0% {
    height: 0;
  }
  100% {
    height: var(--bar-height, 100%);
  }
}

.bar {
  width: 20px;
  background: linear-gradient(180deg, #42A5F5, #2196F3);
  border-radius: 4px 4px 0 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  cursor: pointer;
}

.bar:hover {
  filter: brightness(1.1);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.bar:nth-child(2) {
  background: linear-gradient(180deg, #66BB6A, #43A047);
}

.bar:nth-child(3) {
  background: linear-gradient(180deg, #FFA726, #FB8C00);
}

.chart-hint {
  font-size: 11px;
  color: #999;
  text-align: center;
  margin: 0;
  margin-top: 10px;
}

@media (max-width: 768px) {
  .summary-stats {
    grid-template-columns: 1fr 1fr;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }

  .jobs-grid {
    grid-template-columns: 1fr;
  }

  .charts-row {
    grid-template-columns: 1fr;
  }

  .bar-chart {
    height: 150px;
  }

  .section-controls {
    width: 100%;
    margin-top: 10px;
  }

  .search-input {
    flex: 1;
  }

  .page-header {
    flex-direction: column;
    gap: 15px;
  }
}
</style>
