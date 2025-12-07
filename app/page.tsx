// app/page.tsx
"use client";
import { Button, Form, message } from "antd";
import { useState } from "react";
import SplitLine from "./components/SplitLine";
import CategoryBlock from "./components/CategoryBlock";
import { defaultValue, profileSchema } from "@/lib/profile";
import CVPreview from "./components/CVPreview";
import { formatCV } from "@/lib/cv";
import { convertFormDataToCV } from "@/lib/converter";
import { downloadPDF } from "@/lib/pdf";

export default function Home() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [cvMarkdown, setCvMarkdown] = useState(() => {
    // 初始化时生成预览
    const initialCV = convertFormDataToCV(defaultValue);
    return formatCV(initialCV);
  });

  // 下载 PDF 处理函数
  const handleDownloadPDF = async () => {
    setLoading(true);
    try {
      const formValues = form.getFieldsValue();
      const fileName = formValues.profile?.name || "简历";
      
      // 使用打印专用布局
      await downloadPDF("cv-print-content", fileName);
      message.success("简历下载成功！");
    } catch (error) {
      message.error("简历下载失败，请重试");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen grid grid-cols-3">
      {/* Left Form Section */}
      <div className="col-span-2 h-screen flex flex-col bg-slate-100 flex-1 overflow-y-auto pt-4">
        <Form
          form={form}
          layout="vertical"
          initialValues={defaultValue}
          onValuesChange={(_, allValues) => {
            // 实时转换表单数据为简历格式
            const cvData = convertFormDataToCV(allValues);
            const markdown = formatCV(cvData);
            setCvMarkdown(markdown);
          }}
          onFinish={(values) => {
            console.log(values);
          }}
        >
          {profileSchema.map((item, idx) => (
            <div key={idx}>
              {idx !== 0 && SplitLine()}
              {CategoryBlock({
                form,
                config: item,
              })}
            </div>
          ))}

          <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 shadow-lg flex justify-end mt-4">
            <Form.Item label={null} className="mb-0">
              <Button 
                size="middle" 
                className="mr-2"
                onClick={handleDownloadPDF}
                loading={loading}
              >
                下载 PDF
              </Button>
              <Button type="primary" htmlType="submit" size="middle">
                保存修改
              </Button>
            </Form.Item>
          </div>
        </Form>
      </div>

      <div className="h-screen grid place-items-center bg-gray-50">
        <div className="h-[800px] w-[370px] overflow-y-auto rounded-[3rem] ring-8 ring-slate-800 overflow-hidden bg-white">
          <div id="cv-preview-content" className="w-full h-full overflow-y-auto p-6">
            {cvMarkdown ? (
              <CVPreview markdown={cvMarkdown} />
            ) : (
              <div className="text-center text-gray-400 mt-20">
                <p className="text-sm">填写信息后将实时预览</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 隐藏的打印专用布局 - 用于 PDF 生成 */}
      <div id="cv-print-content" className="fixed -left-[9999px] top-0 w-[210mm] bg-white p-8">
        {cvMarkdown && <CVPreview markdown={cvMarkdown} />}
      </div>
    </div>
  );
}
