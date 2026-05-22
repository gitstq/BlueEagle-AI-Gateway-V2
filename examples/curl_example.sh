#!/bin/bash
# ============================================
# BlueEagle AI Gateway - cURL 调用示例
# 蓝鹰AI网关 cURL 示例代码
#
# 支持模型：GPT-4o, Claude 4, Gemini 2.5 Pro 等全系列模型
# 官网：https://ahg.codes
# ============================================

# 基础配置
API_KEY="YOUR_API_KEY"  # 替换为你的蓝鹰API Key（在 https://ahg.codes 获取）
BASE_URL="https://ahg.codes/v1"

echo "============================================================"
echo "🦅 蓝鹰AI网关 - cURL 调用示例"
echo "🌐 官网: https://ahg.codes"
echo "============================================================"
echo ""

# ============================================
# 示例1：GPT-4o 基础对话
# ============================================
echo ">>> 示例1：GPT-4o 基础对话"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle!"}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo "------------------------------------------------------------"
echo ""

# ============================================
# 示例2：Claude 4 Sonnet 对话
# ============================================
echo ">>> 示例2：Claude 4 Sonnet 对话"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-sonnet-4-20250514",
    "messages": [
      {"role": "user", "content": "What is the advantage of using an AI gateway?"}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo "------------------------------------------------------------"
echo ""

# ============================================
# 示例3：Gemini 2.5 Pro 对话
# ============================================
echo ">>> 示例3：Gemini 2.5 Pro 对话"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo "------------------------------------------------------------"
echo ""

# ============================================
# 示例4：流式输出 (Streaming)
# ============================================
echo ">>> 示例4：GPT-4o 流式输出"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Say hello in 5 languages."}
    ],
    "stream": true
  }'

echo ""
echo "------------------------------------------------------------"
echo ""

# ============================================
# 示例5：查询可用模型列表
# ============================================
echo ">>> 示例5：查询可用模型列表"
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo "============================================================"
echo "✅ 使用前请将 YOUR_API_KEY 替换为你的实际API Key"
echo "🔑 获取API Key: https://ahg.codes"
echo "============================================================"
