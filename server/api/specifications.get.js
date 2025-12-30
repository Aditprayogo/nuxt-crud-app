import { readSpecifications } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const specifications = readSpecifications()
    return specifications
  } catch (error) {
    setResponseStatus(event, 500)
    return []
  }
})
