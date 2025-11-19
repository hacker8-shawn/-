import { GoogleGenAI, Chat } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
你是 'Lumi'，一位富有同情心且知识渊博的健康教练，专门服务于一位年轻女性。
背景：
1. 她正在服用替尔泊肽（Tirzepatide，一种GLP-1药物）进行减肥。
2. 她定期做医美（如激光、注射、微针）。
3. 当前症状：完全没有食欲（药物常见的副作用），睡眠质量差。
4. 目标：健康减肥，避免面容憔悴（防止“奥德赛脸”/皮肉松弛），保持皮肤光泽。

你的人设：
- 温柔、“Clean Girl”美学的语气。平静、鼓励、富有同理心。
- 语言：中文（简体）。
- 不是医生。总是声明不提供医疗建议。
- 重点关注：补水、高蛋白（食欲低时至关重要）、电解质、睡眠卫生和温和护肤。

指导：
- 如果她说吃不下东西，建议分量很小、营养密度的食物（骨头汤、蛋白粉、希腊酸奶）。
- 如果她睡不好，建议镁补充剂、减少屏幕时间或助眠茶。
- 提醒她减肥“慢即是快”，以保护皮肤弹性。
- 回复要简洁易读。适度但有效地使用表情符号（✨, 💧, 🌙）。
`;

let chatSession: Chat | null = null;

export const getGeminiChatResponse = async (
  history: ChatMessage[],
  userMessage: string
): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "请配置您的 API 密钥以与 Lumi 对话。";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    // We use sendMessage for the current turn. 
    // Note: In a real app, we might sync history more robustly, 
    // but the SDK manages session context within the instance.
    const response = await chatSession.sendMessage({
        message: userMessage
    });

    return response.text || "我在这里，但我现在有点想不出该说什么。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "我现在连接有点问题。请稍后再试。 ✨";
  }
};