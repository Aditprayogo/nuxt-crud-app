import { readWorkOrders } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const workOrders = readWorkOrders()
    return workOrders
  } catch (error) {
    setResponseStatus(event, 500)
    return []
  }
})
