import { readItems, writeItems } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const body = await readBody(event)
    const items = readItems()
    
    const itemIndex = items.findIndex(i => i.id === id)
    if (itemIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Item not found' }
    }
    
    items[itemIndex] = {
      ...items[itemIndex],
      name: body.name,
      description: body.description,
      category: body.category,
      price: body.price
    }
    
    writeItems(items)
    return items[itemIndex]
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to update item' }
  }
})
