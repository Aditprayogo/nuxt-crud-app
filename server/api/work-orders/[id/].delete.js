import { readWorkOrders, writeWorkOrders } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const workOrders = readWorkOrders()
    
    const orderIndex = workOrders.findIndex(w => w.id === id)
    if (orderIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Work order not found' }
    }
    
    const deletedOrder = workOrders.splice(orderIndex, 1)[0]
    writeWorkOrders(workOrders)
    
    return { success: true, message: 'Work order deleted successfully' }
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to delete work order' }
  }
})
