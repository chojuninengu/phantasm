export interface GraphNode {
  id: string;
  name: string;
  type: "core" | "service" | "legacy" | "zombie" | "adapter";
  health: number; // 0 - 100
  linesOfCode: number;
  lastModifiedDaysAgo: number;
  author: string;
  isGhostAuthor: boolean;
  incomingCalls: number;
  outgoingCalls: number;
  astSymbolCount: number;
  path: string;
  description: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: "calls" | "imports" | "mutates";
}

export const INITIAL_NODES: GraphNode[] = [
  {
    id: "auth-gateway",
    name: "AuthGateway.ts",
    type: "core",
    health: 94,
    linesOfCode: 420,
    lastModifiedDaysAgo: 4,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 18,
    outgoingCalls: 6,
    astSymbolCount: 24,
    path: "src/auth/AuthGateway.ts",
    description: "JWT and Session authentication broker with rate limiting.",
  },
  {
    id: "user-service",
    name: "UserService.ts",
    type: "service",
    health: 88,
    linesOfCode: 650,
    lastModifiedDaysAgo: 12,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 14,
    outgoingCalls: 8,
    astSymbolCount: 38,
    path: "src/services/UserService.ts",
    description: "User profile management and permission verification.",
  },
  {
    id: "legacy-payment-v1",
    name: "OldPaymentProcessor.js",
    type: "zombie",
    health: 22,
    linesOfCode: 1180,
    lastModifiedDaysAgo: 410,
    author: "David Vance (Departed 2024)",
    isGhostAuthor: true,
    incomingCalls: 0,
    outgoingCalls: 11,
    astSymbolCount: 52,
    path: "legacy/billing/OldPaymentProcessor.js",
    description: "Unmaintained raw SOAP/XML payment gateway. Zero inbound calls detected. Ghost author.",
  },
  {
    id: "billing-engine",
    name: "BillingEngine.ts",
    type: "service",
    health: 79,
    linesOfCode: 890,
    lastModifiedDaysAgo: 28,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 9,
    outgoingCalls: 12,
    astSymbolCount: 44,
    path: "src/billing/BillingEngine.ts",
    description: "Subscription invoicing and webhook dispatcher.",
  },
  {
    id: "inventory-worker",
    name: "StockQueueWorker.ts",
    type: "service",
    health: 91,
    linesOfCode: 310,
    lastModifiedDaysAgo: 9,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 6,
    outgoingCalls: 4,
    astSymbolCount: 16,
    path: "src/workers/StockQueueWorker.ts",
    description: "Event-driven background inventory reconciliation.",
  },
  {
    id: "deprecated-xml-parser",
    name: "XMLPayloadParser.js",
    type: "zombie",
    health: 15,
    linesOfCode: 540,
    lastModifiedDaysAgo: 580,
    author: "Elena Rostova (Departed 2023)",
    isGhostAuthor: true,
    incomingCalls: 1,
    outgoingCalls: 2,
    astSymbolCount: 28,
    path: "utils/xml/XMLPayloadParser.js",
    description: "Vulnerable XML parser abandoned 19 months ago. High security risk.",
  },
  {
    id: "notification-hub",
    name: "NotificationHub.ts",
    type: "core",
    health: 96,
    linesOfCode: 290,
    lastModifiedDaysAgo: 2,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 15,
    outgoingCalls: 3,
    astSymbolCount: 19,
    path: "src/notifications/NotificationHub.ts",
    description: "WebSocket and push alert broadcaster.",
  },
  {
    id: "analytics-sink",
    name: "TelemetrySink.ts",
    type: "adapter",
    health: 85,
    linesOfCode: 480,
    lastModifiedDaysAgo: 19,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 11,
    outgoingCalls: 2,
    astSymbolCount: 22,
    path: "src/telemetry/TelemetrySink.ts",
    description: "High-throughput metric collector and batch stream aggregator.",
  },
  {
    id: "api-gateway",
    name: "APIGateway.ts",
    type: "core",
    health: 97,
    linesOfCode: 310,
    lastModifiedDaysAgo: 1,
    author: "Ju-Nine",
    isGhostAuthor: false,
    incomingCalls: 22,
    outgoingCalls: 9,
    astSymbolCount: 31,
    path: "src/gateway/APIGateway.ts",
    description: "Unified HTTP/gRPC ingress layer with circuit breaker and rate-limiting middleware.",
  },
  {
    id: "config-loader",
    name: "ConfigLoader.js",
    type: "legacy",
    health: 42,
    linesOfCode: 760,
    lastModifiedDaysAgo: 290,
    author: "Marcus Holt (Departed 2024)",
    isGhostAuthor: true,
    incomingCalls: 3,
    outgoingCalls: 1,
    astSymbolCount: 17,
    path: "legacy/config/ConfigLoader.js",
    description: "Env-based config loader with hardcoded fallbacks. Partially replaced by env-schema but never removed.",
  },
];

export const INITIAL_EDGES: GraphEdge[] = [
  { source: "auth-gateway", target: "user-service", type: "calls" },
  { source: "user-service", target: "billing-engine", type: "calls" },
  { source: "billing-engine", target: "notification-hub", type: "calls" },
  { source: "user-service", target: "notification-hub", type: "calls" },
  { source: "billing-engine", target: "analytics-sink", type: "calls" },
  { source: "inventory-worker", target: "analytics-sink", type: "calls" },
  { source: "legacy-payment-v1", target: "deprecated-xml-parser", type: "calls" },
  { source: "api-gateway", target: "auth-gateway", type: "calls" },
  { source: "api-gateway", target: "user-service", type: "calls" },
  { source: "api-gateway", target: "notification-hub", type: "calls" },
  { source: "config-loader", target: "billing-engine", type: "imports" },
  { source: "auth-gateway", target: "analytics-sink", type: "calls" },
];
