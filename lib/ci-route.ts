import { after } from 'next/server'
import { createCITemplateResponse, sendCITemplateEvent, type CITemplate } from './ci-templates'

export function serveCITemplate(request: Request, template: CITemplate, pathname: string): Response {
  const userAgent = request.headers.get('user-agent')
  try {
    after(async () => {
      await sendCITemplateEvent(pathname, template, userAgent)
    })
  } catch {
    // Fail open if invoked outside Next.js request lifecycle.
  }
  return createCITemplateResponse(template)
}
