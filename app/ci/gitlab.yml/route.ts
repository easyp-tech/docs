import { serveCITemplate } from '@/lib/ci-route'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Response {
  return serveCITemplate(request, 'gitlab', '/ci/gitlab.yml')
}
