# Enterprise AI Platform

企业级 AI 中台 / 企业智能体平台 MVP。当前版本使用 Vue 3、TypeScript、Element Plus、ECharts、Vue Flow 实现，覆盖模型接入、知识库 RAG、AI 应用、PromptOps、Agent、工作流编排、评测、监控、安全治理和成本管理等核心模块。

## 运行

安装依赖并启动开发服务：

```bash
npm install
npm run dev
```

访问 `http://localhost:5173`。

## 已实现的 MVP 能力

- 首页工作台：调用量、Token、成功率、时延、活跃应用、告警、趋势图。
- 多模型管理：供应商、能力标签、健康状态、价格、路由策略。
- 知识库 RAG：文档量、切片量、向量引擎、解析状态、召回测试。
- AI 应用管理：应用类型、绑定模型、绑定知识库、发布状态、快速创建。
- Prompt 管理：模板版本、评分、灰度/生产状态、变量调试。
- 智能体管理：工具绑定、执行步骤、成功率、执行轨迹。
- 工作流编排：基于 Vue Flow 的流程画布，包含开始、RAG、LLM、HTTP、人工审核、输出节点。
- 评测中心：准确率、命中率、幻觉率、延迟、成本。
- 监控观测：调用链路、RAG 命中、工具调用、慢请求。
- 安全治理：RBAC 角色、注入检测、脱敏、越权拦截、审计日志。
- 成本管理：按部门/模型统计 Token 和费用，预算进度与优化建议。

## 前端技术栈

- Vue 3：`src/App.vue` 作为主页面组件。
- TypeScript：`src/main.ts`、`src/data.ts` 和严格类型配置。
- Element Plus：布局、菜单、表格、弹窗、表单、标签、进度条等组件。
- ECharts：`src/components/TrendChart.vue` 封装趋势图。
- Vue Flow：`src/components/WorkflowCanvas.vue` 实现工作流编排画布。

## 建议后端分层

```text
backend
  auth             登录、RBAC、多租户上下文
  model-gateway    模型供应商、API Key、路由、降级、健康检测
  rag              文档解析、切片、Embedding、向量检索、重排序
  app-runtime      AI 应用发布、会话、流式输出、引用来源
  promptops        Prompt 模板、变量、版本、灰度、回滚
  agent            工具注册、Function Calling、执行轨迹、人工确认
  evaluation       评测集、批量运行、指标计算、报告导出
  observability    请求日志、链路追踪、指标、告警
  governance       脱敏、内容审核、Prompt Injection、审计
  billing          Token 统计、预算、成本分摊、低成本路由
```

## 技术栈落地建议

- 前端：Vue 3、TypeScript、Ant Design Vue 或 Element Plus、ECharts、Vue Flow。
- 后端：Spring Boot、Spring Security 或 Sa-Token、MyBatis Plus。
- 存储：PostgreSQL / MySQL、Redis、MinIO。
- 检索：Elasticsearch、Milvus、pgvector。
- 消息：Kafka 或 RabbitMQ。
- AI：Spring AI、LangChain4j、OpenAI SDK、Ollama、vLLM。
