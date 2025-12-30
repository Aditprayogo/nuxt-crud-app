import { readItems } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const items = readItems()
    const item = items.find(i => i.id === id)
    
    if (!item) {
      setResponseStatus(event, 404)
      return { success: false, message: 'Item not found' }
    }
    
    return {
      success: true,
      data: item,
      message: 'Item retrieved successfully'
    }
  } catch (error) {
    return {
      success: false,
      message: 'Failed to retrieve item'
    }
  }
})
