import { readWorkOrders } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const workOrders = readWorkOrders()
    const order = workOrders.find(w => w.id === id)
    
    if (!order) {
      setResponseStatus(event, 404)
      return { message: 'Work order not found' }
    }
    
    return order
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to retrieve work order' }
  }
})
