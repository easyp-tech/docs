import { after } from 'next/server'
import { createInstallScriptResponse, sendInstallEvent, type InstallTool } from './install-scripts'

export function serveInstallScript(request: Request, tool: InstallTool, pathname: string): Response {
  const userAgent = request.headers.get('user-agent')
  try {
    after(async () => {
      await sendInstallEvent(pathname, tool, userAgent)
    })
  } catch {
    // Fail open if invoked outside Next.js request lifecycle.
  }
  return createInstallScriptResponse(tool)
}
