// scripts/test-openai.mjs
import { ChatOpenAI } from "@langchain/openai";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 加载 .env.local 文件
dotenv.config({ path: join(__dirname, "../.env.local") });

async function testOpenAI() {
  console.log("🔍 正在测试 OpenAI API 连接...\n");

  // 检查 API Key
  const apiKey = process.env.OPENAI_API_KEY;
  const baseURL = process.env.OPENAI_API_BASE_URL;
  if (!apiKey) {
    console.error("❌ 错误: OPENAI_API_KEY 未在 .env.local 中配置");
    process.exit(1);
  }

  console.log("✅ API Key 已找到");
  console.log(
    `📝 API Key 前缀: ${apiKey.substring(0, 7)}...${apiKey.substring(
      apiKey.length - 4
    )}\n`
  );

  try {
    // 初始化模型
    const model = new ChatOpenAI({
      modelName: "claude_sonnet4",
      temperature: 0.1,
      apiKey: apiKey,
      configuration: {
        baseURL: baseURL,
      },
    });

    console.log("🚀 正在发送测试请求...");

    // 发送测试消息
    const startTime = Date.now();
    const result = await model.invoke("请用一句话介绍你自己");
    const endTime = Date.now();

    console.log("\n✅ OpenAI API 连接成功！");
    console.log(`⏱️  响应时间: ${endTime - startTime}ms`);
    console.log(`🤖 AI 回复: ${result.content}\n`);

    console.log("🎉 测试通过！你可以正常使用 CV Assistant 了。");
    process.exit(0);
  } catch (error) {
    console.error("\n❌ OpenAI API 测试失败");
    console.error("错误信息:", error.message);

    if (error.message.includes("API key")) {
      console.error("\n💡 建议: 请检查你的 API Key 是否正确");
    } else if (
      error.message.includes("network") ||
      error.message.includes("fetch")
    ) {
      console.error("\n💡 建议: 请检查网络连接或代理设置");
    } else if (error.message.includes("rate limit")) {
      console.error("\n💡 建议: API 调用频率超限，请稍后再试");
    } else if (error.message.includes("quota")) {
      console.error("\n💡 建议: API 配额已用尽，请检查账户余额");
    }

    process.exit(1);
  }
}

testOpenAI();
