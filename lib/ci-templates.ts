import { siteHost, umamiHost, umamiWebsiteId } from './analytics.ts'
import { CI_TEMPLATES, type CITemplate } from './ci-templates-data.ts'
import { classifyInstallClient, type InstallClient } from './install-scripts.ts'

export { CI_TEMPLATES, type CITemplate }

const UMAMI_SERVER_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

export function buildUmamiCITemplatePayload(pathname: string, template: CITemplate, client: InstallClient) {
  return {
    type: 'event',
    payload: {
      website: umamiWebsiteId,
      hostname: siteHost,
      url: pathname,
      name: 'ci-template',
      data: {
        template,
        client,
      },
    },
  }
}

export async function sendCITemplateEvent(
  pathname: string,
  template: CITemplate,
  userAgent: string | null,
  timeoutMs = 1500,
): Promise<void> {
  const client = classifyInstallClient(userAgent)
  const body = buildUmamiCITemplatePayload(pathname, template, client)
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
    // Analytics must never fail or delay template delivery.
  }
}

export function createCITemplateResponse(template: CITemplate): Response {
  return new Response(CI_TEMPLATES[template], {
    status: 200,
    headers: {
      'Content-Type': 'text/yaml; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
