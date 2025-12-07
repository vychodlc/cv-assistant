// components/CVPreview.tsx
import React from "react";
import ReactMarkdown from "react-markdown";

interface CVPreviewProps {
  markdown: string;
}

export default function CVPreview({ markdown }: CVPreviewProps) {
  return (
    <div className="prose prose-gray max-w-none">
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl font-bold mb-4 pb-2 border-b-2 border-gray-200 text-gray-900">
              {children}
            </h1>
          ),
          h2: ({ children }) => {
            const text = children?.toString() || "";
            // 移除 emoji 前缀用于样式处理
            return (
              <h2 className="text-2xl font-bold mt-8 mb-4 text-blue-700 flex items-center gap-2">
                {children}
              </h2>
            );
          },
          h3: ({ children }) => (
            <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-800">
              {children}
            </h3>
          ),
          p: ({ children }) => {
            const text = children?.toString() || "";

            // 处理自定义标记
            if (text.startsWith("[!highlight]")) {
              const content = text.replace("[!highlight]", "").trim();
              return (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 my-3 rounded-r-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold text-lg">✨</span>
                    <div>
                      <span className="font-semibold text-green-800">亮点：</span>
                      <span className="text-green-900 ml-1">{content}</span>
                    </div>
                  </div>
                </div>
              );
            }

            if (text.startsWith("[!challenge]")) {
              const content = text.replace("[!challenge]", "").trim();
              return (
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 my-3 rounded-r-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold text-lg">🎯</span>
                    <div>
                      <span className="font-semibold text-orange-800">难点：</span>
                      <span className="text-orange-900 ml-1">{content}</span>
                    </div>
                  </div>
                </div>
              );
            }

            if (text.startsWith("[!suggestion]")) {
              const content = text.replace("[!suggestion]", "").trim();
              return (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-3 rounded-r-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold text-lg">💡</span>
                    <div>
                      <span className="font-semibold text-blue-800">建议：</span>
                      <span className="text-blue-900 ml-1">{content}</span>
                    </div>
                  </div>
                </div>
              );
            }

            return <p className="my-2 text-gray-700 leading-relaxed">{children}</p>;
          },
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-gray-300 pl-4 py-2 my-4 italic text-gray-600 bg-gray-50 rounded-r">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside my-3 space-y-1">{children}</ul>
          ),
          li: ({ children }) => (
            <li className="text-gray-700 ml-4">{children}</li>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-gray-900">{children}</strong>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-blue-600 hover:text-blue-800 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          code: ({ children }) => (
            <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-red-600">
              {children}
            </code>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
