export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export type Experience = {
  type: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  result: string;
};

export type Capability = {
  title: string;
  description: string;
  tools: string[];
};

export type CreativeProject = {
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  alt: string;
  stack: string[];
};

export const metrics: Metric[] = [
  { value: "1,000+", label: "累计成交订单", detail: "个人教育课程店铺" },
  { value: "8w+", label: "累计成交额", detail: "零预算独立运营" },
  { value: "500+", label: "私域用户沉淀", detail: "持续维护复购与口碑" },
  { value: "5w+", label: "单条最高播放", detail: "校园新媒体内容" },
];

export const experiences: Experience[] = [
  {
    type: "个人电商项目 · 独立运营",
    title: "闲鱼教育课程店铺",
    period: "2024.01 — 2024.06",
    summary:
      "从需求调研到私域维护，零预算独立跑通教育资源产品的完整商业闭环。",
    highlights: [
      "基于家长教育资源需求完成选品，优化标题、详情页卖点与阶梯定价。",
      "建立客服话术与售后 SOP，通过福利资料和复购提醒沉淀私域用户。",
      "持续复盘咨询来源、高频问题、成交反馈与售后情况，迭代服务流程。",
    ],
    result: "成交 1,000+ 笔 / 成交额 8w+",
  },
  {
    type: "校园实践 · 新媒体运营负责人",
    title: "校园电视台",
    period: "2024.09 — 2025.06",
    summary:
      "负责账号内容策划与团队协同，用标准流程保障稳定更新，并根据数据持续优化内容。",
    highlights: [
      "搭建选题、脚本、拍摄剪辑、视觉包装、发布复盘的内容生产 SOP。",
      "监测播放、完播、互动和评论反馈，持续优化前 3 秒、标题与剪辑节奏。",
      "协调拍摄、剪辑、出镜和视觉同学，推动每周 1–2 期稳定交付。",
    ],
    result: "增粉 1,000+ / 单条播放 5w+",
  },
  {
    type: "综合方案 · 内容种草与用户转化",
    title: "运营增长综合项目",
    period: "2025.09 — 2025.11",
    summary:
      "围绕教育课程产品设计覆盖用户画像、内容种草、社群触达与转化复盘的增长方案。",
    highlights: [
      "拆解家长、学生与课程资源用户的价格、质量、售后和复购需求。",
      "设计痛点科普、资料展示、场景种草、福利引导、私域沉淀内容链路。",
      "建立播放量、互动率、咨询率、成交率和复购率等周度复盘指标。",
    ],
    result: "覆盖内容 / 用户 / 电商运营",
  },
];

export const capabilities: Capability[] = [
  {
    title: "内容运营",
    description: "从用户痛点出发完成选题、脚本、视觉包装与发布复盘。",
    tools: ["PR", "剪映", "After Effects"],
  },
  {
    title: "用户运营",
    description: "通过咨询、评论与售后反馈识别需求，设计触达和维护动作。",
    tools: ["私域 CRM", "社群话术", "客服 SOP"],
  },
  {
    title: "电商转化",
    description: "具备选品、商品包装、差异化定价、咨询转化与复购经验。",
    tools: ["用户调研", "详情页", "转化链路"],
  },
  {
    title: "数据复盘",
    description: "围绕播放、互动、咨询、成交和复购指标持续迭代策略。",
    tools: ["Excel", "指标体系", "周度复盘"],
  },
  {
    title: "项目协同",
    description: "通过 SOP、排期与多角色沟通，推动任务稳定按时交付。",
    tools: ["飞书", "Office", "流程管理"],
  },
  {
    title: "AI 与创意工具",
    description: "主动探索 AI 编程与动态视觉，提升内容生产和表达效率。",
    tools: ["ChatGPT", "Codex", "Claude Code"],
  },
];

export const creativeProjects: CreativeProject[] = [
  {
    title: "数据增长动态图表",
    category: "动态视觉",
    year: "2026",
    description:
      "将月度业务数据设计为具有节奏感的动态柱状图，用视觉层级突出关键增长节点。",
    image: "/projects/animated-bar-chart.png",
    alt: "月度增长趋势动态柱状图预览",
    stack: ["Remotion", "React", "TypeScript"],
  },
  {
    title: "活力人像动态海报",
    category: "视觉实验",
    year: "2026",
    description:
      "围绕个人照片完成色彩、版式与动效组合，探索轻量化社交内容包装方式。",
    image: "/projects/cheerful-portrait.png",
    alt: "活力人像动态海报预览",
    stack: ["Remotion", "React", "AI 协作"],
  },
];
