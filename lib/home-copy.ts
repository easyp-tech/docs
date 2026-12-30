export const en = {
  nav: {
    features: "Features",
    registry: "Registry",
    enterprise: "Enterprise",
    documentation: "Docs",
    blog: "Blog",
    github: "GitHub",
    sponsor: "Sponsor",
    getStarted: "Get Started"
  },
  hero: {
    badge: {
      beta: "Beta",
      license: "Apache 2.0 CLI & SDKs"
    },
    title: "The Modern Standard for",
    titleHighlight: "Protobuf Workflows",
    subtitle: "A unified Git-native toolkit for linting, code generation, and dependency management. Open-source CLI, compiler, and SDKs (Apache 2.0) with a free self-hosted plugin server (Elastic License 2.0).",
    exploreDocs: "Explore Documentation"
  },
  trustedBy: {
    title: "Trusted by engineering teams at"
  },
  features: {
    title: "Two modes.",
    titleHighlight: "One platform.",
    subtitle: "EasyP combines a developer-friendly CLI with a powerful remote execution engine.",
    localDev: "Local Development",
    remoteInfra: "Remote Infrastructure",
    cli: {
      title: "Supercharge your workflow",
      description: "The built-in easyprotoc pure-Go compiler replaces protoc for parsing, linting, and breaking-change checks, while code generation runs 15 built-in WASM plugins, remote plugins on plugins.easyp.tech, or local protoc-gen-* binaries.",
      packageManager: {
        title: "Package Manager",
        desc: "Version management via protobuf.mod & protobuf.lock. Like Go modules, for Protobuf."
      },
      linting: {
        title: "Instant Linting",
        desc: "44 Buf-compatible lint rules powered by the pure-Go easyprotoc compiler"
      },
      apiSafety: {
        title: "API Safety",
        desc: "69 breaking change checks across FILE, PACKAGE, WIRE_JSON, and WIRE profiles"
      }
    },
    server: {
      title: "Your infrastructure, your rules",
      description: "Forget \"works on my machine\" problems. Centralized generation server guarantees identical results for the entire team.",
      isolatedRuntime: {
        title: "Isolated Runtime",
        desc: "Run versioned plugin bundles (Go, Python, Java, Node) with zero Docker daemon"
      },
      airGap: {
        title: "Air-Gap Ready",
        desc: "Works in completely isolated environments"
      },
      costEffective: {
        title: "Cost Effective",
        desc: "Pay for infrastructure, not per user"
      }
    }
  },
  architecture: {
    title: "Why EasyP is the smarter choice",
    subtitle: "A fundamental shift in how you manage Protobuf infrastructure.",
    dataSovereignty: {
      title: "Data Sovereignty",
      description: "Unlike SaaS solutions where schemas live in the cloud, EasyP is <strong>Git-Native</strong>. Your data never leaves your secure repositories."
    },
    flexibleExecution: {
      title: "Flexible Execution",
      description: "Run <strong>15 Built-in WASM</strong> plugins (Python, Java, Kotlin, C++, C#, PHP, Ruby, Obj-C), offload Go and TypeScript to the <strong>Remote Service</strong> (plugins.easyp.tech), or invoke local protoc-gen-* binaries — no protoc or Docker daemon required."
    },
    noVendorLock: {
      title: "No Vendor Lock-in",
      description: "The CLI, compiler, and SDKs are <strong>Open Source</strong> (Apache 2.0), and the self-hosted plugin server is source-available under <strong>Elastic License 2.0</strong> (free Community tier). Host it yourself, anywhere — no per-user pricing tax."
    }
  },
  footer: {
    description: "The open-source standard for Protobuf workflows. Built for modern engineering teams.",
    product: {
      title: "Product",
      cliTool: "CLI Tool",
      apiService: "API Service",
      registry: "Plugin registry",
      roadmap: "Roadmap",
      documentation: "Documentation",
      enterprise: "Enterprise"
    },
    community: {
      title: "Community",
      github: "GitHub",
      telegram: "Telegram",
      youtube: "YouTube"
    },
    rights: `© ${new Date().getFullYear()} SIPKI TECH LLC (ООО «СИПКИ ТЕХ»). All rights reserved.`,
    privacy: "Privacy",
    terms: "Terms",
    license: "CLI & SDKs: Apache 2.0 · Service: Elastic 2.0"
  }
};
