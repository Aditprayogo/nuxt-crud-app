import { readSpecifications, writeSpecifications } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const specifications = readSpecifications()
    
    const specIndex = specifications.findIndex(s => s.id === id)
    if (specIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Specification not found' }
    }
    
    const deletedSpec = specifications.splice(specIndex, 1)[0]
    writeSpecifications(specifications)
    
    return { success: true, message: 'Specification deleted successfully' }
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to delete specification' }
  }
})
