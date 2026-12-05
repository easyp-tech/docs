import { serveInstallScript } from '@/lib/install-route'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Response {
  return serveInstallScript(request, 'service', '/install-service.sh')
}
