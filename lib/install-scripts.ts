import { siteHost, umamiHost, umamiWebsiteId } from './analytics.ts'
import { INSTALL_SCRIPTS, type InstallTool } from './install-scripts-data.ts'

export { INSTALL_SCRIPTS, type InstallTool }

export type InstallClient = 'curl' | 'wget' | 'fetch' | 'browser' | 'other'

// Umami drops /api/send payloads whose User-Agent matches curl/wget bot lists,
// so the server-side beacon sends a neutral browser UA while recording the
// classified client family in event data.
const UMAMI_SERVER_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

export function classifyInstallClient(userAgent: string | null): InstallClient {
  if (!userAgent) return 'other'
  const ua = userAgent.toLowerCase()
  if (ua.includes('curl/')) return 'curl'
  if (ua.includes('wget/')) return 'wget'
  if (ua.includes('fetch') || ua.includes('undici') || ua.includes('node')) return 'fetch'
  if (
    ua.includes('mozilla/') &&
    (ua.includes('chrome/') || ua.includes('safari/') || ua.includes('firefox/') || ua.includes('edg/'))
  ) {
    return 'browser'
  }
  return 'other'
}

export function buildUmamiInstallPayload(pathname: string, tool: InstallTool, client: InstallClient) {
  return {
    type: 'event',
    payload: {
      website: umamiWebsiteId,
      hostname: siteHost,
      url: pathname,
      name: 'install-script',
      data: {
        tool,
        client,
      },
    },
  }
}

export async function sendInstallEvent(
  pathname: string,
  tool: InstallTool,
  userAgent: string | null,
  timeoutMs = 1500,
): Promise<void> {
  const client = classifyInstallClient(userAgent)
  const body = buildUmamiInstallPayload(pathname, tool, client)
  try {
    await fetch(`${umamiHost}/api/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': UMAMI_SERVER_UA,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch {
    // Analytics must never fail or delay script delivery.
  }
}

export function createInstallScriptResponse(tool: InstallTool): Response {
  return new Response(INSTALL_SCRIPTS[tool], {
    status: 200,
    headers: {
      'Content-Type': 'text/x-shellscript; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
