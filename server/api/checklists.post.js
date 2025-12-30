import { readChecklists, writeChecklists, getNextId } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const checklists = readChecklists()
    
    const newChecklist = {
      id: getNextId(checklists),
      name: body.name,
      status: body.status || 'Pending',
      items: body.items || [],
      completed: 0,
      createdAt: new Date().toISOString()
    }
    
    checklists.push(newChecklist)
    writeChecklists(checklists)
    
    setResponseStatus(event, 201)
    return newChecklist
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to create checklist' }
  }
})
