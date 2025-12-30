import { readWorkOrders, writeWorkOrders } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const body = await readBody(event)
    const workOrders = readWorkOrders()
    
    const orderIndex = workOrders.findIndex(w => w.id === id)
    if (orderIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Work order not found' }
    }
    
    workOrders[orderIndex] = {
      ...workOrders[orderIndex],
      orderId: body.orderId,
      description: body.description,
      status: body.status,
      priority: body.priority,
      dueDate: body.dueDate
    }
    
    writeWorkOrders(workOrders)
    return workOrders[orderIndex]
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to update work order' }
  }
})
