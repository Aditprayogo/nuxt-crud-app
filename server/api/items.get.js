import { readItems } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const items = readItems()
    return items
  } catch (error) {
    setResponseStatus(event, 500)
    return []
  }
})
