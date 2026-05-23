import type { Edge, Node } from "@vue-flow/core";

export type ViewKey =
  | "dashboard"
  | "models"
  | "knowledge"
  | "apps"
  | "prompts"
  | "agents"
  | "workflow"
  | "evaluation"
  | "observability"
  | "security"
  | "cost";

export interface AppRecord {
  name: string;
  type: string;
  model: string;
  kb: string;
  status: string;
  calls: string;
  owner: string;
}

export const viewMeta: Record<ViewKey, { title: string; crumb: string }> = {
  dashboard: { title: "企业级 AI 中台工作台", crumb: "平台总览" },
  models: { title: "多模型接入管理", crumb: "模型网关 / 路由 / 健康检测" },
  knowledge: { title: "知识库 RAG 管理", crumb: "文档解析 / 切片 / 向量检索" },
  apps: { title: "AI 应用管理", crumb: "应用发布 / 嵌入 / API 调用" },
  prompts: { title: "Prompt 管理中心", crumb: "PromptOps / 版本 / 调试" },
  agents: { title: "智能体 Agent 管理", crumb: "工具调用 / 执行轨迹 / 人工确认" },
  workflow: { title: "工作流编排", crumb: "Vue Flow / 节点拖拽 / 流程调试" },
  evaluation: { title: "评测中心", crumb: "数据集 / 批量评测 / 对比报告" },
  observability: { title: "监控与可观测性", crumb: "链路追踪 / 日志 / 告警" },
  security: { title: "安全与合规", crumb: "RBAC / 审计 / 风控策略" },
  cost: { title: "成本管理", crumb: "Token / 预算 / 路由优化" }
};

export const metrics = [
  { label: "今日调用量", value: "128.6k", change: "+18.4%" },
  { label: "Token 消耗", value: "42.8M", change: "+9.1%" },
  { label: "调用成功率", value: "99.27%", change: "+0.8%" },
  { label: "平均响应时延", value: "1.42s", change: "-12.6%" },
  { label: "活跃应用数", value: "86", change: "+7" },
  { label: "活跃用户数", value: "4,218", change: "+286" }
];

export const models = [
  { name: "GPT-4.1", provider: "OpenAI", tags: ["文本生成", "Function Calling", "长上下文"], status: "健康", latency: "1.18s", cost: "¥0.072 / 1k tokens", route: "高质量优先" },
  { name: "DeepSeek-V3", provider: "DeepSeek", tags: ["文本生成", "低成本"], status: "健康", latency: "0.94s", cost: "¥0.009 / 1k tokens", route: "低成本优先" },
  { name: "Qwen-Max", provider: "通义千问", tags: ["文本生成", "多模态", "Embedding"], status: "健康", latency: "1.31s", cost: "¥0.021 / 1k tokens", route: "默认模型" },
  { name: "Claude 3.7", provider: "Anthropic", tags: ["长上下文", "工具调用"], status: "降级", latency: "2.86s", cost: "¥0.066 / 1k tokens", route: "失败自动降级" },
  { name: "bge-m3", provider: "本地模型", tags: ["向量 Embedding", "私有化"], status: "健康", latency: "0.22s", cost: "内网资源", route: "RAG 默认" }
];

export const knowledgeBases = [
  { name: "法务制度库", dept: "法务部", docs: 428, chunks: "18.6k", engine: "pgvector", status: "已完成", hit: 82.4 },
  { name: "客服 FAQ 库", dept: "客户中心", docs: 1260, chunks: "56.1k", engine: "Elasticsearch", status: "解析中", hit: 78.9 },
  { name: "产品资料库", dept: "产品部", docs: 684, chunks: "31.8k", engine: "Milvus", status: "已完成", hit: 86.7 },
  { name: "财务制度库", dept: "财务部", docs: 312, chunks: "11.4k", engine: "Chroma", status: "失败", hit: 65.2 }
];

export const apps: AppRecord[] = [
  { name: "企业知识问答助手", type: "知识库问答", model: "Qwen-Max", kb: "产品资料库", status: "已发布", calls: "38.2k", owner: "运营中台" },
  { name: "合同审查助手", type: "合同审查", model: "GPT-4.1", kb: "法务制度库", status: "灰度中", calls: "9.8k", owner: "法务部" },
  { name: "客服工单助手", type: "客服助手", model: "DeepSeek-V3", kb: "客服 FAQ 库", status: "已发布", calls: "44.7k", owner: "客户中心" },
  { name: "经营 SQL 助手", type: "SQL 助手", model: "Claude 3.7", kb: "指标口径库", status: "下线", calls: "1.2k", owner: "数据部" }
];

export const promptVersions = [
  { name: "知识库问答标准模板", version: "v12", score: "91.6", status: "生产", updated: "2026-05-22 18:20" },
  { name: "合同风险识别模板", version: "v7", score: "88.2", status: "灰度", updated: "2026-05-21 10:11" },
  { name: "客服安抚话术模板", version: "v18", score: "93.4", status: "生产", updated: "2026-05-19 15:42" }
];

export const agents = [
  { name: "销售线索分析 Agent", tools: ["CRM 查询", "HTTP API", "邮件生成"], steps: 6, success: 96.4, status: "已发布" },
  { name: "报销审核 Agent", tools: ["OA 查询", "规则引擎", "人工确认"], steps: 8, success: 92.1, status: "灰度中" },
  { name: "数据库诊断 Agent", tools: ["SQL 执行", "代码沙箱", "工单查询"], steps: 9, success: 89.7, status: "内测" }
];

export const evals = [
  { dataset: "合同风险 500 问", app: "合同审查助手", accuracy: "87.8%", hit: "83.1%", hallucination: "3.2%", latency: "1.82s", cost: "¥68.32" },
  { dataset: "客服 FAQ 回归集", app: "客服工单助手", accuracy: "91.5%", hit: "88.7%", hallucination: "2.1%", latency: "1.06s", cost: "¥22.14" },
  { dataset: "产品资料问答集", app: "企业知识问答助手", accuracy: "89.2%", hit: "86.7%", hallucination: "2.8%", latency: "1.34s", cost: "¥35.78" }
];

export const traces = [
  { id: "req_8f32", app: "合同审查助手", model: "GPT-4.1", rag: "命中 5 / TopK 6", tool: "风险条款抽取", ms: 1842, status: "成功" },
  { id: "req_9c18", app: "客服工单助手", model: "DeepSeek-V3", rag: "命中 4 / TopK 5", tool: "工单查询", ms: 976, status: "成功" },
  { id: "req_55a1", app: "经营 SQL 助手", model: "Claude 3.7", rag: "未启用", tool: "SQL 执行", ms: 4860, status: "慢请求" }
];

export const costRows = [
  { owner: "客户中心", model: "DeepSeek-V3", tokens: "18.4M", cost: "¥1,168", budget: 58 },
  { owner: "法务部", model: "GPT-4.1", tokens: "8.1M", cost: "¥4,912", budget: 82 },
  { owner: "产品部", model: "Qwen-Max", tokens: "11.7M", cost: "¥2,204", budget: 64 },
  { owner: "数据部", model: "Claude 3.7", tokens: "4.6M", cost: "¥2,986", budget: 91 }
];

export const securityRows = [
  { policy: "Prompt Injection 检测", scope: "全量应用", hits: 126, action: "拦截 + 审计", status: "启用" },
  { policy: "敏感信息脱敏", scope: "身份证 / 手机号 / 邮箱", hits: 4208, action: "替换 + 标记", status: "启用" },
  { policy: "越权知识访问", scope: "部门隔离", hits: 58, action: "拒绝访问", status: "启用" },
  { policy: "API Key 加密", scope: "模型供应商", hits: 0, action: "KMS 托管", status: "启用" }
];

export const workflowNodes: Node[] = [
  { id: "start", type: "input", label: "开始节点", position: { x: 20, y: 130 } },
  { id: "rag", label: "知识库检索", position: { x: 210, y: 70 } },
  { id: "llm", label: "LLM 合同审查", position: { x: 410, y: 70 } },
  { id: "human", label: "人工审核", position: { x: 610, y: 130 } },
  { id: "output", type: "output", label: "输出报告", position: { x: 810, y: 130 } },
  { id: "http", label: "OA 审批查询", position: { x: 410, y: 220 } }
];

export const workflowEdges: Edge[] = [
  { id: "e1", source: "start", target: "rag", animated: true },
  { id: "e2", source: "rag", target: "llm", animated: true },
  { id: "e3", source: "llm", target: "human", animated: true },
  { id: "e4", source: "human", target: "output", animated: true },
  { id: "e5", source: "start", target: "http" },
  { id: "e6", source: "http", target: "llm" }
];
