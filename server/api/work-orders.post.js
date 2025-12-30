import { readWorkOrders, writeWorkOrders, getNextId } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const workOrders = readWorkOrders()
    
    const newOrder = {
      id: getNextId(workOrders),
      orderId: body.orderId,
      description: body.description,
      status: body.status,
      priority: body.priority,
      dueDate: body.dueDate,
      createdAt: new Date().toISOString()
    }
    
    workOrders.push(newOrder)
    writeWorkOrders(workOrders)
    
    setResponseStatus(event, 201)
    return newOrder
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to create work order' }
  }
})
