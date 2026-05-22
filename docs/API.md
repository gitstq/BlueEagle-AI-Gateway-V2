# BlueEagle AI Gateway - API 接口文档

## 基础信息

- **Base URL**: `https://ahg.codes/v1`
- **认证方式**: Bearer Token（在 Header 中传递 API Key）
- **接口规范**: 完全兼容 OpenAI API 规范

## 认证

所有请求需要在 Header 中携带 API Key：

```
Authorization: Bearer YOUR_API_KEY
```

## 接口列表

### 1. Chat Completions

创建聊天对话。

**请求**

```
POST https://ahg.codes/v1/chat/completions
```

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| model | string | ✅ | 模型名称，如 `gpt-4o`, `claude-sonnet-4-20250514`, `gemini-2.5-pro` |
| messages | array | ✅ | 消息列表 |
| temperature | float | ❌ | 温度参数，默认 0.7 |
| max_tokens | integer | ❌ | 最大生成 token 数 |
| stream | boolean | ❌ | 是否流式输出，默认 false |
| top_p | float | ❌ | 核采样参数 |
| frequency_penalty | float | ❌ | 频率惩罚 |
| presence_penalty | float | ❌ | 存在惩罚 |

**请求示例**

```json
{
  "model": "gpt-4o",
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"}
  ],
  "temperature": 0.7,
  "max_tokens": 1024
}
```

**响应示例**

```json
{
  "id": "chatcmpl-xxxxx",
  "object": "chat.completion",
  "created": 1234567890,
  "model": "gpt-4o",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Hello! How can I help you today?"
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 20,
    "completion_tokens": 10,
    "total_tokens": 30
  }
}
```

### 2. Models

获取可用模型列表。

**请求**

```
GET https://ahg.codes/v1/models
```

**响应示例**

```json
{
  "object": "list",
  "data": [
    {
      "id": "gpt-4o",
      "object": "model",
      "owned_by": "openai"
    },
    {
      "id": "claude-sonnet-4-20250514",
      "object": "model",
      "owned_by": "anthropic"
    }
  ]
}
```

## 支持的模型

### OpenAI GPT 系列
- `gpt-4o` - GPT-4o
- `gpt-4o-mini` - GPT-4o Mini
- `gpt-4-turbo` - GPT-4 Turbo
- `gpt-4` - GPT-4
- `gpt-3.5-turbo` - GPT-3.5 Turbo
- `o1` - OpenAI o1
- `o1-mini` - OpenAI o1 Mini
- `o3-mini` - OpenAI o3 Mini

### Anthropic Claude 系列
- `claude-sonnet-4-20250514` - Claude 4 Sonnet
- `claude-opus-4-20250514` - Claude 4 Opus
- `claude-3-5-sonnet-20241022` - Claude 3.5 Sonnet
- `claude-3-5-haiku-20241022` - Claude 3.5 Haiku
- `claude-3-opus-20240229` - Claude 3 Opus
- `claude-3-sonnet-20240229` - Claude 3 Sonnet
- `claude-3-haiku-20240307` - Claude 3 Haiku

### Google Gemini 系列
- `gemini-2.5-pro` - Gemini 2.5 Pro
- `gemini-2.5-flash` - Gemini 2.5 Flash
- `gemini-2.0-flash` - Gemini 2.0 Flash
- `gemini-1.5-pro` - Gemini 1.5 Pro
- `gemini-1.5-flash` - Gemini 1.5 Flash

### 其他模型
- `antigravity` - Antigravity 系列

## 错误码

| HTTP 状态码 | 说明 |
|------------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | API Key 无效或已过期 |
| 402 | 余额不足 |
| 429 | 请求频率超限 |
| 500 | 服务器内部错误 |
| 502 | 上游服务异常 |
| 503 | 服务暂时不可用 |

## 注意事项

1. 所有请求必须使用 HTTPS
2. API Key 请妥善保管，不要泄露
3. 按量计费，额度永久有效
4. 支持流式输出（SSE）
5. 完全兼容 OpenAI SDK，只需修改 `base_url` 即可

---

🌐 更多信息请访问官网：[https://ahg.codes](https://ahg.codes)
