import { readItems, writeItems, getNextId } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const items = readItems()
    
    const newItem = {
      id: getNextId(items),
      name: body.name,
      description: body.description,
      category: body.category,
      price: body.price,
      createdAt: new Date().toISOString()
    }
    
    items.push(newItem)
    writeItems(items)
    
    setResponseStatus(event, 201)
    return newItem
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to create item' }
  }
})
