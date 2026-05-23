<script setup lang="ts">
import {
  Aim,
  ChatDotRound,
  Coin,
  Connection,
  DataAnalysis,
  Document,
  Files,
  Histogram,
  Key,
  Lock,
  Monitor,
  Plus,
  Search,
  Setting
} from "@element-plus/icons-vue";
import { computed, reactive, ref, type Component } from "vue";
import TrendChart from "./components/TrendChart.vue";
import WorkflowCanvas from "./components/WorkflowCanvas.vue";
import {
  agents,
  apps,
  costRows,
  evals,
  knowledgeBases,
  metrics,
  models,
  promptVersions,
  securityRows,
  traces,
  viewMeta,
  type AppRecord,
  type ViewKey
} from "./data";

const activeView = ref<ViewKey>("dashboard");
const keyword = ref("");
const createVisible = ref(false);
const createdApps = ref<AppRecord[]>([]);
const form = reactive({
  name: "合同审查助手",
  type: "知识库问答",
  model: "GPT-4.1",
  kb: "法务制度库"
});

const navItems: Array<{ key: ViewKey; label: string; icon: Component }> = [
  { key: "dashboard", label: "工作台", icon: Monitor },
  { key: "models", label: "模型接入", icon: Connection },
  { key: "knowledge", label: "知识库 RAG", icon: Files },
  { key: "apps", label: "AI 应用", icon: ChatDotRound },
  { key: "prompts", label: "PromptOps", icon: Document },
  { key: "agents", label: "智能体", icon: Setting },
  { key: "workflow", label: "工作流编排", icon: DataAnalysis },
  { key: "evaluation", label: "评测中心", icon: Aim },
  { key: "observability", label: "监控观测", icon: Histogram },
  { key: "security", label: "安全治理", icon: Lock },
  { key: "cost", label: "成本管理", icon: Coin }
];

const allApps = computed(() => [...createdApps.value, ...apps]);

const searchResults = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  if (!text) return [];
  return [
    ...allApps.value.map((item) => ({ group: "AI 应用", name: item.name, meta: `${item.type} · ${item.model}` })),
    ...models.map((item) => ({ group: "模型", name: item.name, meta: `${item.provider} · ${item.route}` })),
    ...knowledgeBases.map((item) => ({ group: "知识库", name: item.name, meta: `${item.dept} · ${item.engine}` })),
    ...agents.map((item) => ({ group: "智能体", name: item.name, meta: item.tools.join(" / ") }))
  ].filter((item) => `${item.name} ${item.meta}`.toLowerCase().includes(text));
});

function statusType(status: string) {
  if (["健康", "成功", "已发布", "生产", "已完成", "启用"].includes(status)) return "success";
  if (["降级", "灰度中", "灰度", "解析中", "慢请求", "内测"].includes(status)) return "warning";
  if (["失败", "下线"].includes(status)) return "danger";
  return "info";
}

function switchView(key: string) {
  activeView.value = key as ViewKey;
  keyword.value = "";
}

function createApp() {
  createdApps.value.unshift({
    name: form.name,
    type: form.type,
    model: form.model,
    kb: form.kb,
    status: "灰度中",
    calls: "0",
    owner: "当前部门"
  });
  activeView.value = "apps";
  createVisible.value = false;
}
</script>

<template>
  <el-container class="layout">
    <el-aside width="264px" class="sidebar">
      <div class="brand">
        <span class="brand-mark">AI</span>
        <div>
          <strong>企业 AI 中台</strong>
          <small>Enterprise AI Platform</small>
        </div>
      </div>

      <el-menu class="platform-menu" :default-active="activeView" @select="switchView">
        <el-menu-item v-for="item in navItems" :key="item.key" :index="item.key">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>

      <div class="tenant-card">
        <span class="status-dot" />
        <div>
          <strong>华东集团租户</strong>
          <small>生产环境 · RBAC 已启用</small>
        </div>
      </div>
    </el-aside>

    <el-container class="main">
      <el-header height="auto" class="topbar">
        <div>
          <p>{{ viewMeta[activeView].crumb }}</p>
          <h1>{{ viewMeta[activeView].title }}</h1>
        </div>
        <div class="top-actions">
          <el-input v-model="keyword" class="search-input" clearable placeholder="搜索应用、知识库、模型">
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button :icon="Key" circle />
          <el-button type="primary" :icon="Plus" @click="createVisible = true">新建应用</el-button>
        </div>
      </el-header>

      <el-main class="content">
        <template v-if="keyword">
          <section class="panel">
            <div class="panel-header">
              <h2>搜索结果</h2>
              <el-tag>{{ searchResults.length }} 条</el-tag>
            </div>
            <div v-if="searchResults.length" class="list">
              <div v-for="item in searchResults" :key="`${item.group}-${item.name}`" class="row">
                <div class="row-main">
                  <strong>{{ item.name }}</strong>
                  <div class="row-meta">{{ item.group }} · {{ item.meta }}</div>
                </div>
                <el-button>打开</el-button>
              </div>
            </div>
            <div v-else class="empty-state">未找到匹配内容</div>
          </section>
        </template>

        <template v-else-if="activeView === 'dashboard'">
          <div class="grid metrics">
            <article v-for="item in metrics" :key="item.label" class="metric">
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
              <em>{{ item.change }}</em>
            </article>
          </div>

          <div class="grid two-col">
            <section class="panel">
              <div class="panel-header">
                <h2>调用与成本趋势</h2>
                <el-segmented :options="['今日', '7 天', '30 天']" model-value="今日" />
              </div>
              <TrendChart :values="[38, 44, 52, 49, 68, 74, 83, 76, 92, 104, 111, 128]" />
            </section>
            <section class="panel">
              <div class="panel-header">
                <h2>异常告警</h2>
                <el-button>查看全部</el-button>
              </div>
              <div class="list">
                <div v-for="item in ['Claude 3.7 响应时延连续 15 分钟高于阈值', '财务制度库文档解析失败 12 个文件', '数据部月度预算已使用 91%', '检测到 58 次越权知识库访问']" :key="item" class="row">
                  <div class="row-main">
                    <strong>{{ item }}</strong>
                    <div class="row-meta">已派发 · 自动告警</div>
                  </div>
                  <el-tag type="warning">待处理</el-tag>
                </div>
              </div>
            </section>
          </div>
        </template>

        <template v-else-if="activeView === 'models'">
          <div class="toolbar">
            <el-segmented :options="['全部模型', '文本生成', 'Embedding', '多模态']" model-value="全部模型" />
            <el-button type="primary" :icon="Plus">接入模型</el-button>
          </div>
          <el-table :data="models" border>
            <el-table-column prop="name" label="模型" min-width="140" />
            <el-table-column prop="provider" label="供应商" />
            <el-table-column label="能力标签" min-width="250">
              <template #default="{ row }">
                <div class="tag-list">
                  <el-tag v-for="tag in row.tags" :key="tag" effect="plain">{{ tag }}</el-tag>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="状态">
              <template #default="{ row }"><el-tag :type="statusType(row.status)">{{ row.status }}</el-tag></template>
            </el-table-column>
            <el-table-column prop="latency" label="平均时延" />
            <el-table-column prop="cost" label="单价" min-width="150" />
            <el-table-column prop="route" label="路由策略" min-width="140" />
          </el-table>
        </template>

        <template v-else-if="activeView === 'knowledge'">
          <div class="toolbar">
            <el-segmented :options="['知识库', '文档', '召回测试', '权限']" model-value="知识库" />
            <el-button type="primary" :icon="Plus">创建知识库</el-button>
          </div>
          <div class="entity-grid">
            <article v-for="kb in knowledgeBases" :key="kb.name" class="entity-card">
              <div class="entity-title">
                <h3>{{ kb.name }}</h3>
                <el-tag :type="statusType(kb.status)">{{ kb.status }}</el-tag>
              </div>
              <p>{{ kb.dept }} · {{ kb.engine }}</p>
              <div class="tag-list">
                <el-tag v-for="tag in ['PDF', 'Word', 'Excel']" :key="tag" effect="plain">{{ tag }}</el-tag>
              </div>
              <div>
                <div class="row-meta">{{ kb.docs }} 文档 · {{ kb.chunks }} 切片 · 召回命中 {{ kb.hit }}%</div>
                <el-progress :percentage="kb.hit" :show-text="false" />
              </div>
            </article>
          </div>
          <section class="panel">
            <div class="panel-header">
              <h2>召回测试</h2>
              <el-button>运行测试</el-button>
            </div>
            <div class="split-pane">
              <el-input type="textarea" :rows="9" model-value="如何处理供应商合同中的自动续约条款？" />
              <pre class="code-block">TopK: 6
相似度阈值: 0.72
命中片段:
1. 法务制度库 / 合同管理办法 / 第 4.3 条
2. 法务制度库 / 采购合同模板 / 风险条款
3. 法务制度库 / 审批流程 / 特殊条款确认</pre>
            </div>
          </section>
        </template>

        <template v-else-if="activeView === 'apps'">
          <div class="toolbar">
            <el-segmented :options="['全部应用', '已发布', '灰度中', '下线']" model-value="全部应用" />
            <el-button type="primary" :icon="Plus" @click="createVisible = true">新建应用</el-button>
          </div>
          <el-table :data="allApps" border>
            <el-table-column prop="name" label="应用" min-width="180" />
            <el-table-column prop="type" label="类型" />
            <el-table-column prop="model" label="模型" />
            <el-table-column prop="kb" label="知识库" min-width="140" />
            <el-table-column label="状态">
              <template #default="{ row }"><el-tag :type="statusType(row.status)">{{ row.status }}</el-tag></template>
            </el-table-column>
            <el-table-column prop="calls" label="调用量" />
            <el-table-column prop="owner" label="负责人" />
          </el-table>
        </template>

        <template v-else-if="activeView === 'prompts'">
          <div class="split-pane">
            <section class="panel">
              <div class="panel-header">
                <h2>模板版本</h2>
                <el-button type="primary">发布版本</el-button>
              </div>
              <div class="list">
                <div v-for="prompt in promptVersions" :key="prompt.name" class="row">
                  <div class="row-main">
                    <strong>{{ prompt.name }}</strong>
                    <div class="row-meta">{{ prompt.version }} · 评分 {{ prompt.score }} · {{ prompt.updated }}</div>
                  </div>
                  <el-tag :type="statusType(prompt.status)">{{ prompt.status }}</el-tag>
                </div>
              </div>
            </section>
            <section class="panel">
              <div class="panel-header">
                <h2>在线调试</h2>
                <el-segmented :options="['A 版本', 'B 版本']" model-value="A 版本" />
              </div>
              <pre v-pre class="code-block">你是企业知识库助手。
请基于以下资料回答用户问题。
如果资料中没有答案，请回答“当前知识库中未找到相关信息”。

资料：
{{ context }}

用户问题：
{{ question }}</pre>
            </section>
          </div>
        </template>

        <template v-else-if="activeView === 'agents'">
          <div class="entity-grid">
            <article v-for="agent in agents" :key="agent.name" class="entity-card">
              <div class="entity-title">
                <h3>{{ agent.name }}</h3>
                <el-tag :type="statusType(agent.status)">{{ agent.status }}</el-tag>
              </div>
              <div class="tag-list">
                <el-tag v-for="tool in agent.tools" :key="tool" effect="plain">{{ tool }}</el-tag>
              </div>
              <div class="row-meta">{{ agent.steps }} 个执行步骤 · 成功率 {{ agent.success }}%</div>
              <el-progress :percentage="agent.success" :show-text="false" />
            </article>
          </div>
        </template>

        <template v-else-if="activeView === 'workflow'">
          <section class="panel">
            <div class="panel-header">
              <h2>合同审查流程</h2>
              <el-button type="primary">发布流程</el-button>
            </div>
            <WorkflowCanvas />
          </section>
        </template>

        <template v-else-if="activeView === 'evaluation'">
          <div class="toolbar">
            <el-segmented :options="['评测集', '模型对比', 'Prompt 对比', 'RAG 参数']" model-value="评测集" />
            <el-button type="primary" :icon="Plus">创建评测</el-button>
          </div>
          <el-table :data="evals" border>
            <el-table-column prop="dataset" label="评测集" min-width="180" />
            <el-table-column prop="app" label="应用" min-width="160" />
            <el-table-column prop="accuracy" label="准确率" />
            <el-table-column prop="hit" label="命中率" />
            <el-table-column prop="hallucination" label="幻觉率" />
            <el-table-column prop="latency" label="平均延迟" />
            <el-table-column prop="cost" label="平均成本" />
          </el-table>
          <div class="grid three-col">
            <section class="panel"><h2 class="section-title">准确率趋势</h2><TrendChart :values="[78, 81, 83, 84, 86, 89, 91]" /></section>
            <section class="panel"><h2 class="section-title">幻觉率趋势</h2><TrendChart color="#c65322" :values="[9, 7, 6, 5, 4, 3, 2]" /></section>
            <section class="panel"><h2 class="section-title">Token 成本</h2><TrendChart color="#2261a9" :values="[68, 63, 59, 51, 49, 45, 41]" /></section>
          </div>
        </template>

        <template v-else-if="activeView === 'observability'">
          <div class="grid metrics">
            <article v-for="item in metrics" :key="item.label" class="metric">
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
              <em>{{ item.change }}</em>
            </article>
          </div>
          <section class="panel">
            <div class="panel-header">
              <h2>调用链路追踪</h2>
              <el-button>导出日志</el-button>
            </div>
            <div class="list">
              <div v-for="trace in traces" :key="trace.id" class="row">
                <div class="row-main">
                  <strong>{{ trace.id }} · {{ trace.app }}</strong>
                  <div class="row-meta">{{ trace.model }} · {{ trace.rag }} · 工具：{{ trace.tool }}</div>
                </div>
                <span class="row-meta">{{ trace.ms }} ms</span>
                <el-tag :type="statusType(trace.status)">{{ trace.status }}</el-tag>
              </div>
            </div>
          </section>
        </template>

        <template v-else-if="activeView === 'security'">
          <el-table :data="securityRows" border>
            <el-table-column prop="policy" label="策略" min-width="180" />
            <el-table-column prop="scope" label="范围" min-width="180" />
            <el-table-column prop="hits" label="命中次数" />
            <el-table-column prop="action" label="处置动作" min-width="140" />
            <el-table-column label="状态">
              <template #default="{ row }"><el-tag :type="statusType(row.status)">{{ row.status }}</el-tag></template>
            </el-table-column>
          </el-table>
        </template>

        <template v-else-if="activeView === 'cost'">
          <div class="grid four-col">
            <article v-for="item in ['今日成本 ¥8,934', '本月成本 ¥184,220', '预算使用 72%', '可优化 ¥28,600']" :key="item" class="metric">
              <small>{{ item.split(' ')[0] }}</small>
              <strong>{{ item.split(' ')[1] }}</strong>
              <em>模型路由持续优化</em>
            </article>
          </div>
          <el-table :data="costRows" border>
            <el-table-column prop="owner" label="部门" />
            <el-table-column prop="model" label="主用模型" />
            <el-table-column prop="tokens" label="Token" />
            <el-table-column prop="cost" label="成本" />
            <el-table-column label="预算使用" min-width="180">
              <template #default="{ row }"><el-progress :percentage="row.budget" /></template>
            </el-table-column>
          </el-table>
          <section class="panel">
            <div class="panel-header"><h2>成本趋势</h2></div>
            <TrendChart color="#c65322" :values="[82, 91, 76, 88, 95, 112, 104, 126, 119, 138, 142, 153]" />
          </section>
        </template>
      </el-main>
    </el-container>
  </el-container>

  <el-dialog v-model="createVisible" title="快速创建 AI 应用" width="620px">
    <el-form :model="form" label-width="96px">
      <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
      <el-form-item label="类型">
        <el-select v-model="form.type">
          <el-option label="知识库问答" value="知识库问答" />
          <el-option label="合同审查" value="合同审查" />
          <el-option label="客服助手" value="客服助手" />
          <el-option label="SQL 助手" value="SQL 助手" />
        </el-select>
      </el-form-item>
      <el-form-item label="默认模型">
        <el-select v-model="form.model">
          <el-option v-for="model in models" :key="model.name" :label="model.name" :value="model.name" />
        </el-select>
      </el-form-item>
      <el-form-item label="绑定知识库">
        <el-select v-model="form.kb">
          <el-option v-for="kb in knowledgeBases" :key="kb.name" :label="kb.name" :value="kb.name" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="createVisible = false">取消</el-button>
      <el-button type="primary" @click="createApp">创建</el-button>
    </template>
  </el-dialog>
</template>
