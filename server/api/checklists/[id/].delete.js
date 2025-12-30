import { readChecklists, writeChecklists } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const checklists = readChecklists()
    
    const checklistIndex = checklists.findIndex(c => c.id === id)
    if (checklistIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Checklist not found' }
    }
    
    const deletedChecklist = checklists.splice(checklistIndex, 1)[0]
    writeChecklists(checklists)
    
    return { success: true, message: 'Checklist deleted successfully' }
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to delete checklist' }
  }
})
