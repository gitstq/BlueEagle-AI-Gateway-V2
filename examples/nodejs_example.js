/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * 蓝鹰AI网关 Node.js 示例代码
 *
 * 支持模型：GPT-4o, Claude 4, Gemini 2.5 Pro 等全系列模型
 * 官网：https://ahg.codes
 */

import OpenAI from 'openai';

// ============================================
// 基础配置
// ============================================
const API_KEY = 'YOUR_API_KEY'; // 替换为你的蓝鹰API Key（在 https://ahg.codes 获取）
const BASE_URL = 'https://ahg.codes/v1';

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============================================
// 示例1：基础对话 - GPT-4o
// ============================================
async function chatGPT4o() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: '你是一个有帮助的AI助手。' },
      { role: 'user', content: '请用一句话介绍蓝鹰AI网关的优势。' },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  console.log('GPT-4o 回复：');
  console.log(response.choices[0].message.content);
  console.log(`\n消耗 tokens: ${response.usage.total_tokens}`);
  return response;
}

// ============================================
// 示例2：Claude 4 Sonnet 对话
// ============================================
async function chatClaude() {
  const response = await client.chat.completions.create({
    model: 'claude-sonnet-4-20250514',
    messages: [
      { role: 'user', content: 'What is the advantage of using an AI gateway?' },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  console.log('Claude 4 Sonnet 回复：');
  console.log(response.choices[0].message.content);
  console.log(`\n消耗 tokens: ${response.usage.total_tokens}`);
  return response;
}

// ============================================
// 示例3：Gemini 2.5 Pro 对话
// ============================================
async function chatGemini() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'Explain quantum computing in simple terms.' },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  console.log('Gemini 2.5 Pro 回复：');
  console.log(response.choices[0].message.content);
  console.log(`\n消耗 tokens: ${response.usage.total_tokens}`);
  return response;
}

// ============================================
// 示例4：流式输出 (Streaming)
// ============================================
async function chatStreaming() {
  console.log('GPT-4o 流式回复：');
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: '写一首关于AI的短诗。' },
    ],
    stream: true,
    temperature: 0.9,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  console.log();
}

// ============================================
// 示例5：多轮对话
// ============================================
async function chatMultiTurn() {
  const messages = [
    { role: 'system', content: '你是一个编程专家。' },
    { role: 'user', content: '什么是API网关？' },
  ];

  // 第一轮
  const response1 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
    temperature: 0.7,
  });
  console.log('第一轮回复：', response1.choices[0].message.content);

  // 添加助手回复到历史
  messages.push({ role: 'assistant', content: response1.choices[0].message.content });

  // 第二轮
  messages.push({ role: 'user', content: '它有哪些核心功能？' });
  const response2 = await client.chat.completions.create({
    model: 'gpt-4o',
    messages,
    temperature: 0.7,
  });
  console.log('\n第二轮回复：', response2.choices[0].message.content);
}

// ============================================
// 示例6：查询可用模型列表
// ============================================
async function listModels() {
  const models = await client.models.list();
  console.log('可用模型列表：');
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }
}

// ============================================
// 主函数
// ============================================
async function main() {
  console.log('='.repeat(60));
  console.log('🦅 蓝鹰AI网关 - Node.js 调用示例');
  console.log('🌐 官网: https://ahg.codes');
  console.log('='.repeat(60));
  console.log();

  // 取消注释以运行不同示例
  // await chatGPT4o();
  // await chatClaude();
  // await chatGemini();
  // await chatStreaming();
  // await chatMultiTurn();
  // await listModels();

  console.log('✅ 请将 YOUR_API_KEY 替换为你的实际API Key后运行示例');
  console.log('🔑 获取API Key: https://ahg.codes');
}

main().catch(console.error);
