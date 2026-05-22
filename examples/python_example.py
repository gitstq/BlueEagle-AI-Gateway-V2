"""
BlueEagle AI Gateway - Python 调用示例
蓝鹰AI网关 Python 示例代码

支持模型：GPT-4o, Claude 4, Gemini 2.5 Pro 等全系列模型
官网：https://ahg.codes
"""

from openai import OpenAI

# ============================================
# 基础配置
# ============================================
API_KEY = "YOUR_API_KEY"  # 替换为你的蓝鹰API Key（在 https://ahg.codes 获取）
BASE_URL = "https://ahg.codes/v1"

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL
)


# ============================================
# 示例1：基础对话 - GPT-4o
# ============================================
def chat_gpt4o():
    """使用 GPT-4o 进行对话"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有帮助的AI助手。"},
            {"role": "user", "content": "请用一句话介绍蓝鹰AI网关的优势。"}
        ],
        temperature=0.7,
        max_tokens=1024
    )
    print("GPT-4o 回复：")
    print(response.choices[0].message.content)
    print(f"\n消耗 tokens: {response.usage.total_tokens}")
    return response


# ============================================
# 示例2：Claude 4 Sonnet 对话
# ============================================
def chat_claude():
    """使用 Claude 4 Sonnet 进行对话"""
    response = client.chat.completions.create(
        model="claude-sonnet-4-20250514",
        messages=[
            {"role": "user", "content": "What is the advantage of using an AI gateway?"}
        ],
        temperature=0.7,
        max_tokens=1024
    )
    print("Claude 4 Sonnet 回复：")
    print(response.choices[0].message.content)
    print(f"\n消耗 tokens: {response.usage.total_tokens}")
    return response


# ============================================
# 示例3：Gemini 2.5 Pro 对话
# ============================================
def chat_gemini():
    """使用 Gemini 2.5 Pro 进行对话"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ],
        temperature=0.7,
        max_tokens=1024
    )
    print("Gemini 2.5 Pro 回复：")
    print(response.choices[0].message.content)
    print(f"\n消耗 tokens: {response.usage.total_tokens}")
    return response


# ============================================
# 示例4：流式输出 (Streaming)
# ============================================
def chat_streaming():
    """流式输出示例 - GPT-4o"""
    print("GPT-4o 流式回复：")
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "写一首关于AI的短诗。"}
        ],
        stream=True,
        temperature=0.9
    )
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


# ============================================
# 示例5：多轮对话
# ============================================
def chat_multi_turn():
    """多轮对话示例"""
    messages = [
        {"role": "system", "content": "你是一个编程专家。"},
        {"role": "user", "content": "什么是API网关？"},
    ]

    # 第一轮
    response1 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        temperature=0.7
    )
    print("第一轮回复：", response1.choices[0].message.content)

    # 添加助手回复到历史
    messages.append({"role": "assistant", "content": response1.choices[0].message.content})

    # 第二轮
    messages.append({"role": "user", "content": "它有哪些核心功能？"})
    response2 = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        temperature=0.7
    )
    print("\n第二轮回复：", response2.choices[0].message.content)


# ============================================
# 示例6：查询可用模型列表
# ============================================
def list_models():
    """查询所有可用模型"""
    models = client.models.list()
    print("可用模型列表：")
    for model in models.data:
        print(f"  - {model.id}")


# ============================================
# 主函数
# ============================================
if __name__ == "__main__":
    print("=" * 60)
    print("🦅 蓝鹰AI网关 - Python 调用示例")
    print("🌐 官网: https://ahg.codes")
    print("=" * 60)
    print()

    # 取消注释以运行不同示例
    # chat_gpt4o()
    # chat_claude()
    # chat_gemini()
    # chat_streaming()
    # chat_multi_turn()
    # list_models()

    print("✅ 请将 YOUR_API_KEY 替换为你的实际API Key后运行示例")
    print("🔑 获取API Key: https://ahg.codes")
