import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'

const ITEMS_FILE = resolve('./data/items.json')
const SPECS_FILE = resolve('./data/specifications.json')
const WORK_ORDERS_FILE = resolve('./data/work-orders.json')
const CHECKLISTS_FILE = resolve('./data/checklists.json')

// Items functions
export function readItems() {
  try {
    const content = readFileSync(ITEMS_FILE, 'utf-8')
    const data = JSON.parse(content)
    return data.items || []
  } catch (error) {
    return []
  }
}

export function writeItems(items) {
  try {
    const data = { items }
    writeFileSync(ITEMS_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    throw error
  }
}

// Specifications functions
export function readSpecifications() {
  try {
    const content = readFileSync(SPECS_FILE, 'utf-8')
    const data = JSON.parse(content)
    return data.specifications || []
  } catch (error) {
    return []
  }
}

export function writeSpecifications(specifications) {
  try {
    const data = { specifications }
    writeFileSync(SPECS_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    throw error
  }
}

// Work Orders functions
export function readWorkOrders() {
  try {
    const content = readFileSync(WORK_ORDERS_FILE, 'utf-8')
    const data = JSON.parse(content)
    return data.workOrders || []
  } catch (error) {
    return []
  }
}

export function writeWorkOrders(workOrders) {
  try {
    const data = { workOrders }
    writeFileSync(WORK_ORDERS_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    throw error
  }
}

// Checklists functions
export function readChecklists() {
  try {
    const content = readFileSync(CHECKLISTS_FILE, 'utf-8')
    const data = JSON.parse(content)
    return data.checklists || []
  } catch (error) {
    return []
  }
}

export function writeChecklists(checklists) {
  try {
    const data = { checklists }
    writeFileSync(CHECKLISTS_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    throw error
  }
}

export function getNextId(items) {
  if (items.length === 0) return 1
  return Math.max(...items.map(item => item.id)) + 1
}
