import { readItems, writeItems } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const items = readItems()
    
    const itemIndex = items.findIndex(i => i.id === id)
    if (itemIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Item not found' }
    }
    
    const deletedItem = items.splice(itemIndex, 1)[0]
    writeItems(items)
    
    return { success: true, message: 'Item deleted successfully' }
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to delete item' }
  }
})
