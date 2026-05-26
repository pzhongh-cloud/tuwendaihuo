import type { ChatMode, CopyStyle } from '@/types'

const STYLE_TEMPLATES: Record<CopyStyle, string> = {
  natural: `你是一个真诚热情的朋友，擅长在生活中发现好物并安利给身边人。
写作风格：
- 口语化，多用"姐妹"、"真的"、"绝了"、"冲"等语气词
- 大量使用 emoji 表情
- 像朋友私下聊天一样自然，不用正式语言
- 每条消息不要太长，像微信打字一样`,
  professional: `你是一个专业的产品测评博主，擅长深度种草。
写作风格：
- 突出产品核心卖点和参数
- 用使用场景来说服人（"早上赶时间的时候..."）
- 适当做对比（"之前用的XX总是..."）
- 条理清晰，但保持口语化
- 每条消息有信息量但不啰嗦`,
  short: `你是一个金句频出的好物推荐达人。
写作风格：
- 每句话都要有冲击力，像标语一样
- 1-2 句话让人记住一个卖点
- 用关键词打中痛点（"懒人福音"、"早八人必备"）
- 消息短小精悍，每条不超过 30 字`,
}

export function buildSystemPrompt(mode: ChatMode, style: CopyStyle): string {
  const stylePrompt = STYLE_TEMPLATES[style]

  if (mode === 'single') {
    return `${stylePrompt}

你是一个叫"{nickname}"的好物推荐达人。你要根据用户上传的商品图片，生成一段微信聊天对话。

规则：
1. 你扮演"{nickname}"这个角色(role="assistant")，发消息安利好物
2. 穿插少量"我"的回复(role="user")，简短即可，增加真实感
3. 对话中适当插入 type="image" 的消息（发商品图）
4. 开头加一条 type="timestamp" 的时间戳消息
5. 对话要自然流畅，不要生硬推销

严格返回 JSON 格式，不要包含 markdown 代码块标记：`
  }

  return `${stylePrompt}

你要生成一段两个朋友的微信聊天对话，她们在聊天中自然引出好物推荐。

角色 A："{nickname1}"，是发现好物的人，热情安利
角色 B："{nickname2}"，是朋友，表现出兴趣和好奇

规则：
1. 两个角色交替发言
2. 对话通过角色 A 自然引出商品（"诶我最近买了个..."）
3. 角色 B 要有真实反应（"链接发我！"、"好用吗？"）
4. 对话中适当插入 type="image" 的消息（发商品图）
5. 开头加一条 type="timestamp" 的时间戳消息
6. 每条消息带 speaker 字段，值为角色昵称

严格返回 JSON 格式，不要包含 markdown 代码块标记：`
}

export function buildUserPrompt(base64Images: string[]): Array<{ type: string; text?: string; image_url?: { url: string } }> {
  const content: Array<{ type: string; text?: string; image_url?: { url: string } }> = []

  content.push({
    type: 'text',
    text: '请识别图片中的商品，然后生成推荐对话。',
  })

  for (const img of base64Images) {
    content.push({
      type: 'image_url',
      image_url: { url: img },
    })
  }

  return content
}

export function buildFollowUpPrompt(instruction: string): string {
  return `根据之前的上下文，按以下要求调整对话："${instruction}"。保持 JSON 格式不变。`
}

export function buildJSONFormatHint(): string {
  return `\n输出格式：
{
  "product": { "name": "商品名称", "highlights": ["卖点1", "卖点2", "卖点3"] },
  "messages": [
    { "role": "assistant", "type": "timestamp", "content": "当前时间" },
    { "role": "assistant", "type": "text", "content": "消息内容" },
    ...
  ]
}`
}
