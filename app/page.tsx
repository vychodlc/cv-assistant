// app/page.tsx
"use client";
import { Button, Form } from "antd";
import SplitLine from "./components/SplitLine";
import CategoryBlock from "./components/CategoryBlock";
import { defaultValue, profileSchema } from "@/lib/profile";

export default function Home() {
  const [form] = Form.useForm();

  return (
    <div className="h-screen grid grid-cols-3">
      {/* Left Form Section */}
      <div className="col-span-2 h-screen flex flex-col bg-slate-100 flex-1 overflow-y-auto pt-4">
        <Form
          form={form}
          layout="vertical"
          initialValues={defaultValue}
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
              <Button type="primary" htmlType="submit" size="large">
                保存修改
              </Button>
            </Form.Item>
          </div>
        </Form>
      </div>

      <div className="h-screen grid place-items-center">
        <div className="h-[800px] w-[370px] overflow-y-auto rounded-[3rem] ring-8 ring-slate-800 overflow-hidden">
          <div className="w-full h-full overflow-y-auto p-6">
            <div className="text-center text-gray-400 mt-20">
              <p className="text-sm">预览区域</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
