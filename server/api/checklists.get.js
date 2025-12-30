import { readChecklists } from '~/server/utils/jsonStore'

export default defineEventHandler(async (event) => {
  try {
    const checklists = readChecklists()
    return checklists
  } catch (error) {
    setResponseStatus(event, 500)
    return []
  }
})
