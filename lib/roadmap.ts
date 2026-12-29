import type { AppLocale } from './i18n'

/**
 * The public roadmap. Statuses were checked against releases and merged PRs on
 * 2026-12-29: "shipped" means in a published release, "now" means being worked
 * on or merged but not yet released. Order inside "next" is the order of work;
 * there are no dates on purpose.
 */

export type Product = 'cli' | 'service' | 'mcp' | 'agents'

export interface Item {
  title: string
  body?: string
}

export interface Track {
  product: Product
  tagline: string
  now: Item[]
  /** Shown in the Now lane when it is empty. */
  nowNote?: string
  next: Item[]
}

export interface Milestone {
  date: string
  product: Product
  version?: string
  title: string
  body: string
  url?: string
}

const SERVICE_RELEASE = 'https://github.com/easyp-tech/service/releases/tag/'

const en = {
  metaTitle: 'Roadmap',
  metaDescription:
    'What EasyP has shipped and what comes next: the easyp CLI, the plugin service and plugins.easyp.tech, protoc-gen-mcp and AI agent integrations.',
  title: 'Roadmap.',
  titleHighlight: 'Shipped, now, next.',
  subtitle:
    'What we have released, what we are working on, and the order of what comes after. Plans carry no dates — only order, and only what we intend to build.',
  legend: { shipped: 'Shipped', now: 'Now', next: 'Next', notPlanned: 'Not planned' },
  laneEmpty: 'Nothing in this lane right now.',
  products: {
    cli: 'easyp CLI',
    service: 'Plugin service',
    mcp: 'protoc-gen-mcp',
    agents: 'AI agents',
  } satisfies Record<Product, string>,
  shippedTitle: 'Shipped',
  shippedBody: 'Released and available today, newest first.',
  shipped: [
    {
      date: '2026-12-20',
      product: 'cli',
      version: 'v1.3.1',
      title: 'easyp 1.3: authenticated remote plugins and expanded Git tag resolution',
      body: 'EASYP_TOKEN bearer authentication forwarding over TLS (and localhost loopback) for private remote plugin services with a 120s default per-plugin generation deadline, resolution of numeric unprefixed MAJOR.MINOR.PATCH Git tags (such as 0.0.326) and short SemVer tags (v1, v1.2), deterministic commit-date ordering for untagged pins, protovalidate v1.3.0 BSR compatibility snapshot, and aligned easyp-mcp schema and spec documentation.',
      url: 'https://github.com/easyp-tech/easyp/releases/tag/v1.3.1',
    },
    {
      date: '2026-12-12',
      product: 'cli',
      version: 'v1.2.0',
      title: 'easyp 1.2: easyp build and protobuf.lock schema validation',
      body: 'Standalone easyp build command to compile protobuf modules or plain directories with easyprotoc into deterministic binpb, json, or txtpb FileDescriptorSets (with optional gzip compression, --exclude-imports, --exclude-source-info, --path/--package filters, and --frozen) without easyp.gen.yaml or plugins, plus EASYP_REMOTE_TIMEOUT and full protobuf.lock semantic schema validation.',
      url: 'https://github.com/easyp-tech/easyp/releases/tag/v1.2.0',
    },
    {
      date: '2026-12-08',
      product: 'cli',
      version: 'v1.1.0',
      title: 'easyp 1.1: built-in Language Server (easyp lsp)',
      body: 'Built-in LSP 3.17 server over stdio with lazy workspace indexing, live easyp.yaml lint and compile diagnostics on unsaved buffers, Go-to-Definition (including embedded Well-Known Types), hover docs, context-aware completion with next field tag numbers, references, qualifier-preserving rename, document and workspace symbols, semantic tokens, lossless comment-preserving formatting, and lint quick fixes.',
      url: 'https://github.com/easyp-tech/easyp/releases/tag/v1.1.0',
    },
    {
      date: '2026-12-08',
      product: 'cli',
      version: 'v0.3.0',
      title: 'easyprotoc 0.3: incremental LSP session and lossless formatter',
      body: 'Incremental LSPSession engine with fault-tolerant AST retention, UTF-16 position mapping, symbol resolution, completion, references, safe rename, semantic tokens, and a lossless comment-preserving .proto formatter.',
      url: 'https://github.com/easyp-tech/easyprotoc/releases/tag/v0.3.0',
    },
    {
      date: '2026-12-07',
      product: 'service',
      version: 'v1.3.3',
      title: 'Service 1.3.3 and protoc-gen-mcp in the registry',
      body: 'Published easyp/mcp (protoc-gen-mcp v1.0.0–v1.2.0) and easyp/easydoc (v0.4.0) to plugins.easyp.tech, fixed HTTPS >16 MiB S3/MinIO uploads with SHA-256 checksums, hardened HTTP/MCP rate and body limits, fixed Helm NetworkPolicy MCP ingress and standalone Go SDK module resolution, and enabled live license.file reloads.',
      url: `${SERVICE_RELEASE}v1.3.3`,
    },
    {
      date: '2026-12-07',
      product: 'cli',
      version: 'v1.0.0',
      title: 'easyp 1.0 stable',
      body: 'First stable v1 release: protobuf.mod / protobuf.lock, easyp.yaml and easyp.gen.yaml, 44 lint rules, 69 compiler-backed breaking rules across 4 profiles (FILE, PACKAGE, WIRE_JSON, WIRE) with Line/Column positions, 15 built-in WASM plugins, remote registry support, and the easyp-mcp stdio server.',
      url: 'https://github.com/easyp-tech/easyp/releases',
    },
    {
      date: '2026-12-05',
      product: 'mcp',
      version: 'v1.2.0',
      title: 'protoc-gen-mcp 1.2: multimodal outputs and server instructions',
      body: 'ImageContent and AudioContent tool outputs, server title / instructions / instructions_file, the 44-tool CloudOps showcase, and SHA-256 verified install script across Go, Python, TypeScript, Java, Kotlin and Swift.',
      url: 'https://github.com/easyp-tech/protoc-gen-mcp/releases/tag/v1.2.0',
    },
    {
      date: '2026-12-04',
      product: 'cli',
      version: 'v0.2.0',
      title: 'easyprotoc — pure-Go Protobuf compiler',
      body: 'EasyP’s own pure-Go Protobuf compiler replacing protocompile and go-protoparser across lint, breaking, and generate — with proto2, proto3, and Protobuf Editions 2023 support, protoc 36.2 descriptor parity, and zero external protoc dependency.',
      url: 'https://github.com/easyp-tech/easyprotoc/releases/tag/v0.2.0',
    },
    {
      date: '2026-12-03',
      product: 'mcp',
      version: 'v1.1.0',
      title: 'protoc-gen-mcp 1.1: Swift target',
      body: 'Swift 6.2+ target on the official MCP Swift SDK, bringing Swift to full parity alongside Go, Python, TypeScript, Java and Kotlin across tools, resources, prompts, OAuth and MCP Apps metadata.',
      url: 'https://github.com/easyp-tech/protoc-gen-mcp/releases/tag/v1.1.0',
    },
    {
      date: '2026-11-20',
      product: 'agents',
      title: 'easyp-mcp: v1 config reference for AI agents',
      body: 'Standalone stdio MCP server shipping with easyp 1.0. Exposes the easyp_config_describe tool with JSON Schema, protobuf.mod grammar, field docs, and valid v1 examples for easyp.yaml, easyp.gen.yaml, protobuf.mod, and protobuf.lock.',
      url: 'https://github.com/easyp-tech/easyp/tree/main/cmd/easyp-mcp',
    },
    {
      date: '2026-11-19',
      product: 'service',
      version: 'v1.3.2',
      title: 'latest means the newest version',
      body: 'latest now picks the highest version compared as numbers (v1.36.11 over v1.36.9). The MCP endpoint reports the running release and returns lowerCamelCase fields throughout.',
      url: `${SERVICE_RELEASE}v1.3.2`,
    },
    {
      date: '2026-11-14',
      product: 'mcp',
      version: 'v1.0.0',
      title: 'protoc-gen-mcp 1.0',
      body: 'Go on the official MCP Go SDK; Python, TypeScript, Java and Kotlin at parity with it. Tools, resources and prompts in every language, OAuth for HTTP servers, MCP Apps UI metadata.',
      url: 'https://github.com/easyp-tech/protoc-gen-mcp/releases/tag/v1.0.0',
    },
    {
      date: '2026-11-10',
      product: 'service',
      title: 'Public plugin registry: plugins.easyp.tech',
      body: '80 plugins and 1,700+ versions — Go, gRPC, Connect, TypeScript, Python, Java, Rust, Swift and more — ready to use from easyp.gen.yaml without installing anything.',
    },
    {
      date: '2026-10-30',
      product: 'service',
      version: 'v1.3.0',
      title: 'Reproducible plugin packs',
      body: 'The same plugin always packs to the same bytes, and plugins are built for the platform the service runs on.',
      url: `${SERVICE_RELEASE}v1.3.0`,
    },
    {
      date: '2026-10-24',
      product: 'service',
      version: 'v1.2.0',
      title: 'Helm StatefulSet and one-pass publishing',
      body: 'Each replica gets its own plugin cache volume; plugins publish builds, verifies, uploads and registers in a single pass.',
      url: `${SERVICE_RELEASE}v1.2.0`,
    },
    {
      date: '2026-10-05',
      product: 'cli',
      version: 'v1 preview',
      title: 'easyp v1 nightly builds',
      body: 'New config (protobuf.mod / protobuf.lock, nested Git modules, replace), migrate from v0, get, mod tidy, descriptor-based breaking checks, EASYP_PROXY.',
      url: 'https://github.com/easyp-tech/easyp/releases',
    },
    {
      date: '2026-10-05',
      product: 'service',
      version: 'v1.1.0',
      title: 'Interpreted plugins run anywhere',
      body: '22 plugins built on Python, Node or the JVM became relocatable bundles, verified when they are built.',
      url: `${SERVICE_RELEASE}v1.1.0`,
    },
    {
      date: '2026-09-27',
      product: 'mcp',
      title: 'protoc-gen-mcp in awesome-go',
      body: 'Listed in the awesome-go catalogue.',
      url: 'https://github.com/avelino/awesome-go/pull/6715',
    },
    {
      date: '2026-09-14',
      product: 'service',
      version: 'v1.0.0',
      title: 'Plugin service 1.0',
      body: 'First stable release: remote code generation over gRPC with a frozen API contract, a Go SDK, and community and enterprise tiers.',
      url: `${SERVICE_RELEASE}v1.0.0`,
    },
  ] satisfies Milestone[],
  aheadTitle: 'Now and next',
  aheadBody: 'Per product: what is in progress, then what follows, in order.',
  tracks: [
    {
      product: 'cli',
      tagline: 'A drop-in buf replacement',
      now: [
        { title: 'easyp format', body: '-w, --diff, --exit-code, --stdin-filepath.' },
        {
          title: 'easyp migrate --from-buf',
          body: 'buf.yaml, buf.gen.yaml and buf.lock to easyp configs in one command.',
        },
        {
          title: 'Compatibility checked every night',
          body: 'Against the latest buf and protoc (lint, breaking, descriptors); editions 2023 shipped, editions 2024 next; Windows in CI.',
        },
      ],
      next: [
        { title: 'VS Code extension, then JetBrains plugin' },
        { title: 'Only what changed', body: '--changed-since for lint, generate, breaking, build and format.' },
        { title: 'easyp changelog', body: 'API changes between two refs as Markdown, and as a PR comment.' },
        { title: 'easyp mod outdated and easyp docs' },
        { title: 'easyp init --from-protoc', body: 'Turn a protoc command line into an easyp config.' },
        {
          title: 'More commands',
          body: 'config ls-lint-rules, PROTOVALIDATE rule, mod graph, export, stats, convert, source edit deprecate, custom rules as wasm plugins.',
        },
      ],
    },
    {
      product: 'service',
      tagline: 'Your plugins, run for you',
      now: [
        {
          title: 'Generation result cache',
          body: 'The same request with the same plugin is answered without running it.',
        },
        { title: 'Smaller, faster requests', body: 'Compressed requests and a faster plugin cold start.' },
        { title: 'easyp-svc migrate down', body: 'Run the migration rollbacks that already exist.' },
        { title: 'A slimmer Go SDK', body: 'Without the MCP dependencies for clients that do not need them.' },
      ],
      next: [
        { title: 'Plugin sandbox', body: 'WebAssembly where a plugin builds to it, OS-level isolation for the rest.' },
        { title: 'Users and permissions', body: 'Organisations, roles, plugin owners, SSO and OIDC; mTLS identities.' },
        { title: 'Generated SDKs', body: 'go get, npm, pip and Maven packages with generated code.' },
        { title: 'Catalogue', body: 'More plugins, automatic version updates, signed plugin archives and provenance.' },
        { title: 'Code generation over MCP', body: 'So an agent can call the service itself.' },
      ],
    },
    {
      product: 'mcp',
      tagline: 'Any proto service → an MCP server',
      now: [
        { title: 'Long tool names', body: 'Shortened to 64 characters with a hash instead of failing generation.' },
        { title: 'Every language checked in CI with MCP Inspector' },
      ],
      next: [
        {
          title: 'gRPC pass-through',
          body: 'The generated server calls your existing gRPC service — no handlers to write.',
        },
        { title: 'Strict schemas', body: 'For OpenAI, Gemini and Anthropic strict mode.' },
        { title: 'Server-streaming RPCs and progress notifications' },
        { title: 'Elicitation, sampling and completions' },
        { title: 'Typed MCP clients' },
        { title: 'OpenTelemetry tracing and metrics' },
      ],
    },
    {
      product: 'agents',
      tagline: 'Schemas your agent checks itself',
      now: [
        {
          title: 'easyp-mcp: CLI tools beyond easyp_config_describe',
          body: 'easyp-mcp already ships easyp_config_describe for v1 config schemas, grammar, and examples; expanding it with lint, breaking, build, format, generate, and symbol search alongside the language server.',
        },
      ],
      next: [
        {
          title: 'Skills, hooks and ready-made commands',
          body: 'An agent that edits a .proto file formats and lints it, and fixes its own mistakes.',
        },
        { title: 'Claude Code plugin' },
        { title: 'OpenAI Codex' },
        { title: 'Gemini CLI and Antigravity' },
        { title: 'Cursor, then GitHub Copilot, then Grok' },
        { title: 'Windsurf, Zed, JetBrains AI, Cline' },
      ],
    },
  ] satisfies Track[],
  notPlannedTitle: 'Not planned',
  notPlannedBody:
    'buf’s cloud commands. EasyP works differently: dependencies come from Git, plugins from a service you can run yourself.',
  notPlanned: ['push', 'registry *', 'beta registry *', 'policy', 'price', 'studio-agent', 'webhook'],
  notPlannedWhy: 'If one of these is what keeps you on buf, tell us — that is exactly the feedback this list is for.',
  cta: {
    title: 'Missing something?',
    body: 'Open an issue or write to us in Telegram. What people ask for moves things up this page.',
    issues: 'Open an issue',
    plugins: 'Browse plugins',
  },
}

const ru: typeof en = {
  metaTitle: 'Роадмап',
  metaDescription:
    'Что уже вышло в EasyP и что дальше: CLI easyp, сервис плагинов и plugins.easyp.tech, protoc-gen-mcp и интеграции с AI-агентами.',
  title: 'Роадмап.',
  titleHighlight: 'Сделано, сейчас, дальше.',
  subtitle:
    'Что уже вышло, над чем работаем и в каком порядке пойдём дальше. У планов нет дат — только порядок, и только то, что действительно собираемся делать.',
  legend: { shipped: 'Сделано', now: 'Сейчас', next: 'Дальше', notPlanned: 'Не делаем' },
  laneEmpty: 'Здесь пока пусто.',
  products: {
    cli: 'CLI easyp',
    service: 'Сервис плагинов',
    mcp: 'protoc-gen-mcp',
    agents: 'AI-агенты',
  },
  shippedTitle: 'Сделано',
  shippedBody: 'Вышло и доступно уже сейчас, от новых к старым.',
  shipped: [
    {
      date: '2026-12-20',
      product: 'cli',
      version: 'v1.3.1',
      title: 'easyp 1.3: аутентификация для удалённых плагинов и расширенное разрешение Git-тегов',
      body: 'Передача bearer-токена EASYP_TOKEN поверх TLS (и локального loopback) для приватных сервисов удалённых плагинов с таймаутом генерации 120s по умолчанию, поддержка числовых Git-тегов MAJOR.MINOR.PATCH без префикса v (например, 0.0.326) и коротких SemVer-тегов (v1, v1.2), детерминированный выбор версий без тегов по дате коммита, снапшот совместимости protovalidate v1.3.0 из BSR и синхронизированные схемы и спецификации easyp-mcp.',
      url: 'https://github.com/easyp-tech/easyp/releases/tag/v1.3.1',
    },
    {
      date: '2026-12-12',
      product: 'cli',
      version: 'v1.2.0',
      title: 'easyp 1.2: команда easyp build и валидация схемы protobuf.lock',
      body: 'Автономная команда easyp build для компиляции protobuf-модулей и обычных каталогов через easyprotoc в детерминированные FileDescriptorSet форматов binpb, json и txtpb (с опциональным gzip-сжатием, --exclude-imports, --exclude-source-info, фильтрами --path/--package и --frozen) без easyp.gen.yaml и плагинов, а также EASYP_REMOTE_TIMEOUT и полная семантическая валидация схемы protobuf.lock.',
      url: 'https://github.com/easyp-tech/easyp/releases/tag/v1.2.0',
    },
    {
      date: '2026-12-08',
      product: 'cli',
      version: 'v1.1.0',
      title: 'easyp 1.1: встроенный языковой сервер (easyp lsp)',
      body: 'Встроенный сервер LSP 3.17 поверх stdio: ленивая индексация воркспейса, live-диагностика компилятора и правил easyp.yaml по несохранённым буферам, переход к определению (включая встроенные Well-Known Types), hover с комментариями, контекстное автодополнение со следующим свободным номером тега, поиск ссылок, переименование с сохранением квалификаторов пакетов, символы документа и проекта, semantic tokens, форматирование без потери комментариев и быстрые исправления линтера.',
      url: 'https://github.com/easyp-tech/easyp/releases/tag/v1.1.0',
    },
    {
      date: '2026-12-08',
      product: 'cli',
      version: 'v0.3.0',
      title: 'easyprotoc 0.3: инкрементальная LSP-сессия и форматтер без потери комментариев',
      body: 'Инкрементальный движок LSPSession с сохранением последнего валидного AST при синтаксических ошибках, UTF-16 позициями, разрешением символов, автодополнением, поиском ссылок, безопасным переименованием, semantic tokens и форматтером .proto без потери комментариев.',
      url: 'https://github.com/easyp-tech/easyprotoc/releases/tag/v0.3.0',
    },
    {
      date: '2026-12-07',
      product: 'service',
      version: 'v1.3.3',
      title: 'Сервис 1.3.3 и protoc-gen-mcp в реестре',
      body: 'Опубликованы easyp/mcp (protoc-gen-mcp v1.0.0–v1.2.0) и easyp/easydoc (v0.4.0) на plugins.easyp.tech, исправлена загрузка архивов >16 MiB в MinIO по HTTPS через SHA-256 checksum, добавлены лимиты и защита HTTP/MCP, поправлены Helm NetworkPolicy для MCP и автономная сборка Go SDK, а также горячая перечитка license.file.',
      url: `${SERVICE_RELEASE}v1.3.3`,
    },
    {
      date: '2026-12-07',
      product: 'cli',
      version: 'v1.0.0',
      title: 'Стабильный easyp 1.0',
      body: 'Первый стабильный релиз v1: protobuf.mod / protobuf.lock, easyp.yaml и easyp.gen.yaml, 44 правила линтера, 69 правил breaking на базе компилятора в 4 профилях (FILE, PACKAGE, WIRE_JSON, WIRE) с точными позициями Line/Column, 15 встроенных WASM-плагинов, поддержка удалённого реестра и stdio-сервер easyp-mcp.',
      url: 'https://github.com/easyp-tech/easyp/releases',
    },
    {
      date: '2026-12-05',
      product: 'mcp',
      version: 'v1.2.0',
      title: 'protoc-gen-mcp 1.2: мультимодальные ответы и инструкции сервера',
      body: 'Ответы инструментов с ImageContent и AudioContent, настройки сервера title / instructions / instructions_file, CloudOps-витрина на 44 инструмента и скрипт установки с проверкой SHA-256 для Go, Python, TypeScript, Java, Kotlin и Swift.',
      url: 'https://github.com/easyp-tech/protoc-gen-mcp/releases/tag/v1.2.0',
    },
    {
      date: '2026-12-04',
      product: 'cli',
      version: 'v0.2.0',
      title: 'easyprotoc — собственный Protobuf-компилятор на Go',
      body: 'Собственный pure-Go компилятор Protobuf, заменивший protocompile и go-protoparser в lint, breaking и generate — с поддержкой proto2, proto3 и Protobuf Editions 2023, паритетом дескрипторов с protoc 36.2 и без внешней зависимости от protoc.',
      url: 'https://github.com/easyp-tech/easyprotoc/releases/tag/v0.2.0',
    },
    {
      date: '2026-12-03',
      product: 'mcp',
      version: 'v1.1.0',
      title: 'protoc-gen-mcp 1.1: поддержка Swift',
      body: 'Генерация под Swift 6.2+ на официальном MCP Swift SDK — полный паритет с Go, Python, TypeScript, Java и Kotlin по tools, resources, prompts, OAuth и метаданным MCP Apps.',
      url: 'https://github.com/easyp-tech/protoc-gen-mcp/releases/tag/v1.1.0',
    },
    {
      date: '2026-11-20',
      product: 'agents',
      title: 'easyp-mcp: справочник v1-конфигов для AI-агентов',
      body: 'Отдельный stdio MCP-сервер в составе easyp 1.0. Предоставляет инструмент easyp_config_describe с JSON Schema, грамматикой protobuf.mod, документацией полей и валидными v1-примерами для easyp.yaml, easyp.gen.yaml, protobuf.mod и protobuf.lock.',
      url: 'https://github.com/easyp-tech/easyp/tree/main/cmd/easyp-mcp',
    },
    {
      date: '2026-11-19',
      product: 'service',
      version: 'v1.3.2',
      title: 'latest — самая новая версия',
      body: 'latest выбирает самую большую версию при сравнении номеров как чисел (v1.36.11, а не v1.36.9). MCP-эндпоинт сообщает версию сервиса и отдаёт все поля в lowerCamelCase.',
      url: `${SERVICE_RELEASE}v1.3.2`,
    },
    {
      date: '2026-11-14',
      product: 'mcp',
      version: 'v1.0.0',
      title: 'protoc-gen-mcp 1.0',
      body: 'Go на официальном MCP Go SDK; Python, TypeScript, Java и Kotlin на том же уровне. Tools, resources и prompts во всех языках, OAuth для HTTP-серверов, метаданные интерфейса MCP Apps.',
      url: 'https://github.com/easyp-tech/protoc-gen-mcp/releases/tag/v1.0.0',
    },
    {
      date: '2026-11-10',
      product: 'service',
      title: 'Публичный реестр плагинов: plugins.easyp.tech',
      body: '80 плагинов и больше 1700 версий — Go, gRPC, Connect, TypeScript, Python, Java, Rust, Swift и другие — подключаются из easyp.gen.yaml без установки.',
    },
    {
      date: '2026-10-30',
      product: 'service',
      version: 'v1.3.0',
      title: 'Воспроизводимые сборки плагинов',
      body: 'Один и тот же плагин всегда упаковывается в одни и те же байты и собирается под платформу, на которой работает сервис.',
      url: `${SERVICE_RELEASE}v1.3.0`,
    },
    {
      date: '2026-10-24',
      product: 'service',
      version: 'v1.2.0',
      title: 'StatefulSet в Helm и публикация за один проход',
      body: 'У каждой реплики свой том для кэша плагинов; plugins publish собирает, проверяет, загружает и регистрирует за один проход.',
      url: `${SERVICE_RELEASE}v1.2.0`,
    },
    {
      date: '2026-10-05',
      product: 'cli',
      version: 'v1 preview',
      title: 'Ночные сборки easyp v1',
      body: 'Новый конфиг (protobuf.mod / protobuf.lock, вложенные Git-модули, replace), миграция с v0, get, mod tidy, проверка breaking по дескрипторам, EASYP_PROXY.',
      url: 'https://github.com/easyp-tech/easyp/releases',
    },
    {
      date: '2026-10-05',
      product: 'service',
      version: 'v1.1.0',
      title: 'Интерпретируемые плагины работают где угодно',
      body: '22 плагина на Python, Node и JVM стали переносимыми бандлами, которые проверяются при сборке.',
      url: `${SERVICE_RELEASE}v1.1.0`,
    },
    {
      date: '2026-09-27',
      product: 'mcp',
      title: 'protoc-gen-mcp в awesome-go',
      body: 'Добавлен в каталог awesome-go.',
      url: 'https://github.com/avelino/awesome-go/pull/6715',
    },
    {
      date: '2026-09-14',
      product: 'service',
      version: 'v1.0.0',
      title: 'Сервис плагинов 1.0',
      body: 'Первый стабильный релиз: удалённая генерация кода по gRPC с зафиксированным контрактом API, Go SDK, тарифы community и enterprise.',
      url: `${SERVICE_RELEASE}v1.0.0`,
    },
  ],
  aheadTitle: 'Сейчас и дальше',
  aheadBody: 'По каждому продукту: что в работе и что следующее, по порядку.',
  tracks: [
    {
      product: 'cli',
      tagline: 'Замена buf один в один',
      now: [
        { title: 'easyp format', body: '-w, --diff, --exit-code, --stdin-filepath.' },
        {
          title: 'easyp migrate --from-buf',
          body: 'buf.yaml, buf.gen.yaml и buf.lock в конфиги easyp одной командой.',
        },
        {
          title: 'Совместимость проверяется каждую ночь',
          body: 'С последними buf и protoc (lint, breaking, дескрипторы); editions 2023 уже вышли, editions 2024 дальше; Windows в CI.',
        },
      ],
      next: [
        { title: 'Расширение VS Code, затем плагин JetBrains' },
        { title: 'Только изменённое', body: '--changed-since для lint, generate, breaking, build и format.' },
        { title: 'easyp changelog', body: 'Изменения API между двумя ревизиями в Markdown и комментарием к PR.' },
        { title: 'easyp mod outdated и easyp docs' },
        { title: 'easyp init --from-protoc', body: 'Вызов protoc превращается в конфиг easyp.' },
        {
          title: 'Другие команды',
          body: 'config ls-lint-rules, правило PROTOVALIDATE, mod graph, export, stats, convert, source edit deprecate, свои правила через wasm-плагины.',
        },
      ],
    },
    {
      product: 'service',
      tagline: 'Плагины запускаются за вас',
      now: [
        { title: 'Кэш результатов генерации', body: 'Тот же запрос с тем же плагином — готовый ответ без запуска.' },
        { title: 'Запросы меньше и быстрее', body: 'Сжатие запросов и более быстрый холодный старт плагина.' },
        { title: 'easyp-svc migrate down', body: 'Запуск уже написанных откатов миграций.' },
        { title: 'Лёгкий Go SDK', body: 'Без MCP-зависимостей для клиентов, которым они не нужны.' },
      ],
      next: [
        {
          title: 'Песочница для плагинов',
          body: 'WebAssembly, где плагин в него собирается, изоляция на уровне ОС для остальных.',
        },
        {
          title: 'Пользователи и права',
          body: 'Организации, роли, владельцы плагинов, SSO и OIDC; пользователь из сертификата mTLS.',
        },
        { title: 'Сгенерированные SDK', body: 'Пакеты go get, npm, pip и Maven с готовым кодом.' },
        {
          title: 'Каталог',
          body: 'Больше плагинов, автообновление версий, подписанные архивы плагинов и их происхождение.',
        },
        { title: 'Генерация кода через MCP', body: 'Чтобы агент сам вызывал сервис.' },
      ],
    },
    {
      product: 'mcp',
      tagline: 'Любой proto-сервис → MCP-сервер',
      now: [
        { title: 'Длинные имена инструментов', body: 'Сокращаются до 64 символов с хешем, а не роняют генерацию.' },
        { title: 'Каждый язык проверяется в CI через MCP Inspector' },
      ],
      next: [
        {
          title: 'Проброс в gRPC',
          body: 'Сгенерированный сервер сам вызывает ваш gRPC-сервис — обработчики писать не нужно.',
        },
        { title: 'Strict-схемы', body: 'Для strict mode в OpenAI, Gemini и Anthropic.' },
        { title: 'Server-streaming RPC и уведомления о прогрессе' },
        { title: 'Elicitation, sampling и completions' },
        { title: 'Типизированные MCP-клиенты' },
        { title: 'Трассировка и метрики OpenTelemetry' },
      ],
    },
    {
      product: 'agents',
      tagline: 'Схемы, которые агент проверяет сам',
      now: [
        {
          title: 'easyp-mcp: инструменты CLI поверх easyp_config_describe',
          body: 'easyp-mcp уже поставляет easyp_config_describe со схемами, грамматикой и примерами v1-конфигов; расширяем его инструментами lint, breaking, build, format, generate и поиском символов вместе с языковым сервером.',
        },
      ],
      next: [
        {
          title: 'Навыки, хуки и готовые команды',
          body: 'Агент поменял .proto — файл сразу форматируется и проверяется, агент исправляет свои ошибки сам.',
        },
        { title: 'Плагин для Claude Code' },
        { title: 'OpenAI Codex' },
        { title: 'Gemini CLI и Antigravity' },
        { title: 'Cursor, затем GitHub Copilot, затем Grok' },
        { title: 'Windsurf, Zed, JetBrains AI, Cline' },
      ],
    },
  ],
  notPlannedTitle: 'Не делаем',
  notPlannedBody:
    'Облачные команды buf. EasyP устроен иначе: зависимости — из Git, плагины — из сервиса, который можно поднять у себя.',
  notPlanned: ['push', 'registry *', 'beta registry *', 'policy', 'price', 'studio-agent', 'webhook'],
  notPlannedWhy:
    'Если именно что-то из этого держит вас на buf — напишите нам: этот список для такой обратной связи и нужен.',
  cta: {
    title: 'Чего-то не хватает?',
    body: 'Откройте issue или напишите нам в Telegram. То, о чём просят, поднимается выше на этой странице.',
    issues: 'Открыть issue',
    plugins: 'Каталог плагинов',
  },
}

export type RoadmapCopy = typeof en

export function roadmap(locale: AppLocale): RoadmapCopy {
  return locale === 'ru' ? ru : en
}
