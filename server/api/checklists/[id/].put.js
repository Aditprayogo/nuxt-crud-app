import { readChecklists, writeChecklists } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const body = await readBody(event)
    const checklists = readChecklists()
    
    const checklistIndex = checklists.findIndex(c => c.id === id)
    if (checklistIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Checklist not found' }
    }
    
    checklists[checklistIndex] = {
      ...checklists[checklistIndex],
      name: body.name,
      status: body.status,
      items: body.items,
      completed: body.completed
    }
    
    writeChecklists(checklists)
    return checklists[checklistIndex]
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to update checklist' }
  }
})
