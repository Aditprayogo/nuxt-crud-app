import { readSpecifications, writeSpecifications } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id') || '0')
    const body = await readBody(event)
    const specifications = readSpecifications()
    
    const specIndex = specifications.findIndex(s => s.id === id)
    if (specIndex === -1) {
      setResponseStatus(event, 404)
      return { message: 'Specification not found' }
    }
    
    specifications[specIndex] = {
      ...specifications[specIndex],
      name: body.name,
      vessel: body.vessel,
      groupNo: body.groupNo,
      sortOrder: body.sortOrder
    }
    
    writeSpecifications(specifications)
    return specifications[specIndex]
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to update specification' }
  }
})
