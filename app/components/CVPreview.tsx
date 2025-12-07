// components/CVPreview.tsx
import React from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

interface CVPreviewProps {
  markdown: string;
}

export default function CVPreview({ markdown }: CVPreviewProps) {
  // 自定义 Markdown 组件样式 - 参考简洁简历布局
  const components: Components = {
    h1: ({ children }) => (
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {children}
      </h1>
    ),
    h2: ({ children }) => {
      // 工作经历、项目经历等大标题 - 添加下划线分隔
      const text = String(children);
      // 移除 emoji
      const cleanText = text.replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();
      return (
        <h2 className="text-lg font-bold text-gray-900 mt-6 mb-4 pb-2 border-b border-gray-200">
          {cleanText}
        </h2>
      );
    },
    h3: ({ children }) => {
      // 公司名称 + 职位 或 项目名称
      const text = String(children);
      const parts = text.split(' | ');
      
      if (parts.length > 1) {
        // 包含时间信息的情况
        return (
          <div className="flex justify-between items-baseline mt-5 mb-3">
            <h3 className="text-base font-bold text-gray-900">{parts[0]}</h3>
            <span className="text-sm text-gray-600">{parts[1]}</span>
          </div>
        );
      }
      
      // 提取公司名和职位
      const match = text.match(/(.+?)\s*-\s*(.+)/);
      if (match) {
        return (
          <h3 className="text-base font-bold text-gray-900 mt-5 mb-1">
            {match[1].trim()}
          </h3>
        );
      }
      
      return (
        <h3 className="text-base font-bold text-gray-900 mt-5 mb-1">
          {children}
        </h3>
      );
    },
    p: ({ children }) => {
      const text = String(children);
      
      // 检查是否是时间和职位信息（包含 emoji）
      if (text.includes('📧') || text.includes('📱') || text.includes('📍')) {
        return <p className="text-sm text-gray-600 mb-4">{children}</p>;
      }
      
      // 检查是否是日期范围（例如：2024/07 - 至今）
      if (/\d{4}[./-]\d{2}\s*-\s*.+/.test(text)) {
        return <p className="text-sm text-gray-600 mb-2">{children}</p>;
      }
      
      // 检查是否是技术栈信息
      if (text.includes('**') && text.includes('：')) {
        return <p className="text-sm text-gray-700 mb-2 leading-relaxed">{children}</p>;
      }
      
      return <p className="text-sm text-gray-700 mb-2 leading-relaxed">{children}</p>;
    },
    ul: ({ children }) => (
      <ul className="space-y-2 mb-4">{children}</ul>
    ),
    li: ({ children }) => (
      <li className="text-sm text-gray-700 leading-relaxed flex">
        <span className="mr-2 text-gray-400">•</span>
        <span className="flex-1">{children}</span>
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="text-sm text-gray-600 italic my-3 pl-3 border-l-2 border-gray-300">
        {children}
      </blockquote>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-gray-900">{children}</strong>
    ),
  };

  return (
    <div className="max-w-none">
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}
