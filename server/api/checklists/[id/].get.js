import { readChecklists } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const checklists = readChecklists()
    const checklist = checklists.find(c => c.id === id)
    
    if (!checklist) {
      setResponseStatus(event, 404)
      return { message: 'Checklist not found' }
    }
    
    return checklist
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to retrieve checklist' }
  }
})
