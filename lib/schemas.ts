import { SCHEMA_DOCUMENTS, type SchemaCanonicalName } from './schemas-data.ts'

export { SCHEMA_DOCUMENTS, type SchemaCanonicalName }

const SCHEMA_ALIASES: Record<string, SchemaCanonicalName> = {
  'easyp-v1.schema.json': 'easyp-v1.schema.json',
  'easyp.schema.json': 'easyp-v1.schema.json',
  'easyp.gen-v1.schema.json': 'easyp.gen-v1.schema.json',
  'easyp.gen.schema.json': 'easyp.gen-v1.schema.json',
  'protobuf.lock-v1.schema.json': 'protobuf.lock-v1.schema.json',
  'protobuf.lock.schema.json': 'protobuf.lock-v1.schema.json',
}

export const SERVED_SCHEMA_NAMES = Object.keys(SCHEMA_ALIASES)

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export function resolveSchemaDocument(name: string): string | null {
  const canonical = SCHEMA_ALIASES[name]
  if (!canonical) {
    return null
  }
  return SCHEMA_DOCUMENTS[canonical]
}

export function createSchemaResponse(name: string): Response {
  const body = resolveSchemaDocument(name)
  if (body === null) {
    return new Response(JSON.stringify({ error: 'Schema not found', name }), {
      status: 404,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }

  return new Response(body, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/schema+json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

export function createSchemaOptionsResponse(): Response {
  return new Response(null, {
    status: 204,
    headers: {
      ...CORS_HEADERS,
      'Access-Control-Max-Age': '86400',
    },
  })
}
