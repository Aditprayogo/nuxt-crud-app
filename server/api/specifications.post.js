import { readSpecifications, writeSpecifications, getNextId } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const specifications = readSpecifications()
    
    const newSpec = {
      id: getNextId(specifications),
      name: body.name,
      vessel: body.vessel,
      groupNo: body.groupNo,
      sortOrder: body.sortOrder,
      createdAt: new Date().toISOString()
    }
    
    specifications.push(newSpec)
    writeSpecifications(specifications)
    
    setResponseStatus(event, 201)
    return newSpec
  } catch (error) {
    setResponseStatus(event, 500)
    return { message: 'Failed to create specification' }
  }
})
