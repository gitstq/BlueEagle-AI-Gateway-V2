<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

### 🌐 全球顶尖大模型统一API网关 — 一站式接入所有主流AI模型
### 🌐 The Unified API Gateway for World-Class AI Models — Access All Leading LLMs from One Endpoint

**一站式AI，十分之一价 | One Gateway, One-Tenth Price**

[![Official Site](https://img.shields.io/badge/官网-ahg.codes-blue?style=flat-square&logo=global)](https://ahg.codes)
[![0.09x Cost](https://img.shields.io/badge/消耗倍率-0.09x-green?style=flat-square)](https://ahg.codes)
[![1:1 Recharge](https://img.shields.io/badge/充值比例-1:1-orange?style=flat-square)](https://ahg.codes)
[![Native API Pool](https://img.shields.io/badge/号池-100%25原生官方-blueviolet?style=flat-square)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/接口-OpenAI兼容-success?style=flat-square)](https://ahg.codes)
[![Free Trial](https://img.shields.io/badge/测试-免费注册即送-yellow?style=flat-square)](https://ahg.codes)

</div>

---

## 📖 项目简介 | About

**蓝鹰AI网关**是一个面向开发者和企业的高质量AI大模型API中转服务。通过统一网关，用户只需一个API Key即可无缝访问OpenAI GPT全系列、Anthropic Claude全系列、Google Gemini全系列等全球顶尖大模型。

**BlueEagle AI Gateway** is a premium AI model API relay service designed for developers and enterprises. Through a unified gateway, users can seamlessly access OpenAI GPT, Anthropic Claude, Google Gemini, and other world-class LLMs with a single API key.

### 🔥 为什么选择蓝鹰？| Why BlueEagle?

| 特性 | 蓝鹰AI网关 | 其他中转站 |
|------|-----------|-----------|
| 💰 消耗倍率 | **0.09x（官方9%）** | 0.3x ~ 1.0x |
| 💳 充值比例 | **1:1（1元=1美元）** | 5:1 ~ 10:1 |
| 🔑 号池质量 | **100%原生官方号池** | 混合/共享/二次中转 |
| ⏱️ 故障切换 | 毫秒级自动切换 | 手动/无切换 |
| 🔌 接口兼容 | 完全兼容OpenAI规范 | 部分兼容 |
| 🧪 免费测试 | 注册即送测试额度 | 多数不提供 |
| ♾️ 额度有效期 | **永久有效，不清零** | 30天~90天 |

> 💡 **一句话总结**：充1元人民币，享受1美元官方额度，实际消耗仅为官方定价的9%。
>
> 💡 **In short**: Recharge 1 CNY, get 1 USD official credit, actual cost is only 9% of official pricing.

---

## ✨ 核心优势 | Core Advantages

### 🇨🇳 中文

- **💰 0.09x 极致低价** — 仅为官方定价的9%，用GPT-4o的价格用GPT-4
- **💳 1:1 充值比例** — 充1元=1美元官方额度，无汇率损耗
- **🔑 100%原生官方号池** — 无掺假、无共享、无二次中转，品质有保障
- **⚡ 毫秒级故障切换** — 多账号智能负载均衡，服务永不中断
- **🔌 零代码迁移** — 完全兼容OpenAI接口规范，改个base_url即可
- **🧪 免费测试** — 注册即送测试额度，零风险体验
- **♾️ 额度永不过期** — 充值额度永久有效，用多少付多少

### 🇺🇸 English

- **💰 0.09x Ultra-Low Cost** — Only 9% of official pricing
- **💳 1:1 Recharge Rate** — 1 CNY = 1 USD official credit
- **🔑 100% Native Official API Pool** — No mixing, no sharing, no secondary relay
- **⚡ Millisecond Failover** — Multi-account intelligent load balancing
- **🔌 Zero-Code Migration** — Fully compatible with OpenAI API spec
- **🧪 Free Trial** — Test credits upon registration
- **♾️ Credits Never Expire** — Pay as you go, credits stay forever

---

## 📋 支持模型 | Supported Models

| 模型系列 | 支持模型 | 状态 |
|---------|---------|------|
| **OpenAI GPT** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, o1, o1-mini, o3-mini | ✅ 已支持 |
| **Anthropic Claude** | Claude 4 Sonnet, Claude 4 Opus, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | ✅ 已支持 |
| **Google Gemini** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash | ✅ 已支持 |
| **Antigravity** | Antigravity系列模型 | ✅ 已支持 |
| **DeepSeek** | DeepSeek-V3, DeepSeek-R1 | 🔜 即将支持 |
| **通义千问** | Qwen-Max, Qwen-Plus | 🔜 即将支持 |
| **Meta Llama** | Llama 3, Llama 3.1 | 🔜 即将支持 |

> 📌 持续更新中，更多模型即将上线！访问 [https://ahg.codes](https://ahg.codes) 查看最新模型列表。
>
> 📌 More models coming soon! Visit [https://ahg.codes](https://ahg.codes) for the latest model list.

---

## 🚀 快速开始 | Quick Start

### 前置条件 | Prerequisites

1. 前往 [https://ahg.codes](https://ahg.codes) 注册账号
2. 获取你的 API Key（注册即送免费测试额度）
3. 将 `base_url` 设置为 `https://ahg.codes/v1`

### 1️⃣ cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    "temperature": 0.7
  }'
```

### 2️⃣ Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

### 3️⃣ Node.js 示例

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle!' }
    ],
    temperature: 0.7
  });

  console.log(response.choices[0].message.content);
}

main();
```

### 4️⃣ Claude 模型调用示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="claude-sonnet-4-20250514",
    messages=[
        {"role": "user", "content": "Hello from Claude via BlueEagle!"}
    ]
)

print(response.choices[0].message.content)
```

### 5️⃣ Gemini 模型调用示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gemini-2.5-pro",
    messages=[
        {"role": "user", "content": "Hello from Gemini via BlueEagle!"}
    ]
)

print(response.choices[0].message.content)
```

> 💡 **提示**：所有模型均通过统一的OpenAI兼容接口调用，只需更改 `model` 参数即可切换模型。

---

## 💰 充值与计费 | Pricing & Billing

### 🇨🇳 中文说明

| 项目 | 说明 |
|------|------|
| 充值比例 | **1元人民币 = 1美元官方额度** |
| 消耗倍率 | **0.09x**（官方定价的9%） |
| 计费方式 | 按量计费，用多少付多少 |
| 额度有效期 | **永久有效，不清零** |
| 最低充值 | 访问官网查看最新充值方案 |

### 计费示例

以 GPT-4o 为例（官方定价 $5/1M input tokens）：

| 使用量 | 官方费用 | 蓝鹰费用 | 节省 |
|--------|---------|---------|------|
| 100万 input tokens | $5.00 | **$0.45** | 91% |
| 1000万 input tokens | $50.00 | **$4.50** | 91% |
| 1亿 input tokens | $500.00 | **$45.00** | 91% |

> 🎯 充值10元人民币 = 10美元官方额度，按0.09x消耗，实际可使用约 **$111** 等值的官方API调用！

### 🇺🇸 English

| Item | Description |
|------|-------------|
| Recharge Rate | **1 CNY = 1 USD official credit** |
| Cost Multiplier | **0.09x** (9% of official pricing) |
| Billing | Pay-as-you-go |
| Credit Validity | **Never expires** |

### Pricing Example

Using GPT-4o (official: $5/1M input tokens):

| Usage | Official Cost | BlueEagle Cost | Savings |
|-------|--------------|----------------|---------|
| 1M input tokens | $5.00 | **$0.45** | 91% |
| 10M input tokens | $50.00 | **$4.50** | 91% |
| 100M input tokens | $500.00 | **$45.00** | 91% |

> 🎯 Recharge 10 CNY = 10 USD credit → at 0.09x rate → equivalent to **~$111** in official API usage!

---

## ⚔️ 竞品对比 | Competitive Comparison

| 特性 | 蓝鹰AI网关 | OpenRouter | API2D | 其他中转站 |
|------|-----------|------------|-------|-----------|
| 💰 消耗倍率 | **0.09x** | 0.7x ~ 1.2x | 0.3x ~ 0.5x | 0.2x ~ 1.0x |
| 💳 充值比例 | **1:1** | 1:1(USD) | 7:1 ~ 10:1 | 5:1 ~ 10:1 |
| 🔑 号池质量 | **100%原生官方** | 官方+社区 | 混合 | 未知 |
| 🔄 故障切换 | **毫秒级自动** | 有 | 无 | 无/手动 |
| 🔌 OpenAI兼容 | **完全兼容** | 完全兼容 | 部分兼容 | 部分兼容 |
| 🧪 免费测试 | **✅ 注册即送** | ✅ 有 | ❌ 无 | 部分有 |
| ♾️ 额度有效期 | **永久** | 永久 | 30天 | 30~90天 |
| 🌐 支持模型数 | **GPT+Claude+Gemini** | 丰富 | GPT为主 | 不定 |

---

## 🏗️ 项目结构 | Project Structure

```
BlueEagle-AI-Gateway/
├── README.md                    # 项目说明文档
├── LICENSE                      # 开源许可证
├── examples/
│   ├── python_example.py        # Python 调用示例
│   ├── nodejs_example.js        # Node.js 调用示例
│   └── curl_example.sh          # cURL 调用示例
└── docs/
    └── API.md                   # API 接口文档
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**：[https://ahg.codes](https://ahg.codes)
- 📧 **邮箱**：通过官网联系
- 💬 **技术支持**：注册后通过官网获取技术支持

---

## ⚠️ 免责声明 | Disclaimer

本项目仓库仅用于宣传和推广蓝鹰AI网关服务。所有AI模型服务由各模型官方提供，蓝鹰AI网关仅提供API中转服务。使用本服务时，请遵守各AI模型提供商的使用条款和当地法律法规。

This repository is for promotional purposes only. All AI model services are provided by their respective official providers. BlueEagle AI Gateway only provides API relay services. Users must comply with the terms of service of each AI model provider and applicable local laws and regulations.

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给一个Star！⭐**

**⭐ If you find this project helpful, please give it a Star! ⭐**

[🌐 访问官网开始使用 | Visit Official Site to Get Started](https://ahg.codes)

</div>
