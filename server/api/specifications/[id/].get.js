import { readSpecifications } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const specifications = readSpecifications()
    const spec = specifications.find(s => s.id === id)
    
    if (!spec) {
      setResponseStatus(event, 404)
      return { message: 'Specification not found' }
    }
    
    return spec
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to retrieve specification' }
  }
})
