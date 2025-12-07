// app/api/agent/route.ts
import { NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";

// 定义输出结构
const projectSchema = z.object({
  title: z.string().describe("项目名称，使用 STAR 方法描述"),
  description: z.string().describe("项目简要描述，包含背景和成果"),
  highlights: z
    .array(z.string())
    .min(2)
    .max(5)
    .describe("项目亮点，至少2个，最多5个，必须包含量化数据"),
  challenge: z.string().describe("核心技术难点，需要具体到技术细节和解决方案"),
  suggestion: z.string().describe("优化建议，给出具体可落地的改进方向"),
  technologies: z
    .array(z.string())
    .optional()
    .describe("使用的技术栈，例如：React, Node.js, MongoDB"),
  duration: z.string().optional().describe("项目周期，例如：2023.06 - 2023.12"),
});

type ActionType =
  | "generate_project"
  | "extract_highlights"
  | "analyze_challenge"
  | "provide_suggestion";

export async function POST(request: Request) {
  try {
    const { input, action = "generate_project" } = (await request.json()) as {
      input: string;
      action?: ActionType;
    };

    if (!input || typeof input !== "string" || input.trim().length < 5) {
      return NextResponse.json(
        { error: "输入至少需要5个字符" },
        { status: 400 }
      );
    }

    // 初始化模型
    const model = new ChatOpenAI({
      modelName: "claude_sonnet4",
      temperature: 0.1,
      apiKey: process.env.OPENAI_API_KEY,
      configuration: {
        baseURL: process.env.OPENAI_API_BASE_URL,
      },
    });

    // 创建结构化输出解析器
    const parser = StructuredOutputParser.fromZodSchema(projectSchema);

    // 根据不同的 action 使用不同的 prompt
    let promptTemplate: string;

    switch (action) {
      case "generate_project":
        promptTemplate = `你是一位资深 HR 和简历优化专家，擅长使用 STAR 法则（Situation-Task-Action-Result）优化简历。

用户工作内容：{input}

请根据用户的输入，生成一份专业的项目经历描述。要求：
1. **项目名称**：简洁明了，体现核心价值（例如："电商平台性能优化项目"）
2. **项目描述**：使用 STAR 法则，包含背景、任务、行动和结果，必须有量化数据
3. **亮点提取**：至少2个，最多5个，必须包含具体的量化成果（如：提升40%性能、降低30%错误率）
4. **技术难点**：具体说明遇到的核心技术挑战和解决方案
5. **优化建议**：给出1-2个具体可落地的改进方向

{format_instructions}`;
        break;

      case "extract_highlights":
        promptTemplate = `你是一位专业的简历顾问，擅长从工作内容中提取亮点。

用户工作内容：{input}

请帮助用户提取工作亮点，要求：
- 必须包含量化数据（如：提升、降低、增加等百分比或具体数字）
- 突出技术价值和业务价值
- 使用动词开头，简洁有力

{format_instructions}`;
        break;

      case "analyze_challenge":
        promptTemplate = `你是一位技术专家，擅长分析项目中的技术难点。

用户工作内容：{input}

请分析这项工作中的核心技术难点和解决方案，要求：
- 具体到技术细节（如：高并发、性能瓶颈、架构设计等）
- 说明如何解决的
- 体现技术深度

{format_instructions}`;
        break;

      case "provide_suggestion":
        promptTemplate = `你是一位职业发展顾问，擅长给出简历优化建议。

用户工作内容：{input}

请给出具体的优化建议，要求：
- 可操作、可落地
- 针对性强
- 有助于提升简历竞争力

{format_instructions}`;
        break;

      default:
        promptTemplate = `{input}\n\n{format_instructions}`;
    }

    const prompt = PromptTemplate.fromTemplate(promptTemplate);

    // 创建链
    const chain = RunnableSequence.from([prompt, model, parser]);

    // 执行
    const result = await chain.invoke({
      input: input.trim(),
      format_instructions: parser.getFormatInstructions(),
    });

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("API Error:", error);

    // 更详细的错误信息
    const errorMessage = error instanceof Error ? error.message : "未知错误";
    if (errorMessage.includes("API key")) {
      return NextResponse.json(
        { error: "OpenAI API Key 未配置或无效" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: errorMessage || "服务器处理失败，请稍后重试" },
      { status: 500 }
    );
  }
}
