import { createSchemaOptionsResponse, createSchemaResponse } from '@/lib/schemas'

export const dynamic = 'force-dynamic'

export async function GET(
  _request: Request,
  context: { params: Promise<{ name: string }> },
): Promise<Response> {
  const { name } = await context.params
  return createSchemaResponse(name)
}

export function OPTIONS(): Response {
  return createSchemaOptionsResponse()
}
