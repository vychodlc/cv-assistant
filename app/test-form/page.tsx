"use client";
import { Form, Input, Button } from "antd";
import dayjs from "dayjs";
import { DatePicker } from "antd";

const { RangePicker } = DatePicker;

export default function TestForm() {
  const [form] = Form.useForm();

  const testData = {
    items: [
      {
        name: "测试1",
        time: ["2020/01", "2021/01"],
      },
      {
        name: "测试2",
        time: ["2021/01", "2022/01"],
      },
    ],
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Form.List 测试</h1>
      <Form
        form={form}
        initialValues={testData}
        onFinish={(values) => {
          console.log("提交的值:", values);
        }}
      >
        <Form.List name="items">
          {(fields, { add, remove }) => (
            <>
              {fields.map((field, index) => (
                <div key={field.key} className="border p-4 mb-4">
                  <h3>项目 #{index + 1}</h3>
                  <Form.Item
                    label="名称"
                    name={[field.name, "name"]}
                  >
                    <Input />
                  </Form.Item>
                  <Form.Item
                    label="时间"
                    name={[field.name, "time"]}
                    getValueFromEvent={(dates) => {
                      if (!dates) return dates;
                      return dates.map((date: dayjs.Dayjs) => date?.format('YYYY/MM'));
                    }}
                    getValueProps={(value) => {
                      if (!value || !Array.isArray(value)) return { value: undefined };
                      return {
                        value: value.map((v) => v ? dayjs(v, 'YYYY/MM') : null)
                      };
                    }}
                  >
                    <RangePicker picker="month" />
                  </Form.Item>
                  <Button onClick={() => remove(field.name)}>删除</Button>
                </div>
              ))}
              <Button onClick={() => add()}>添加项目</Button>
            </>
          )}
        </Form.List>
        <Button type="primary" htmlType="submit" className="mt-4">
          提交
        </Button>
      </Form>
    </div>
  );
}
