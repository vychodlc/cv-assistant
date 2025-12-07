import { Button, Col, DatePicker, Form, FormInstance, Input, Row } from "antd";
import type { CategoryConfig, FormItemConfig } from "@/types";
import { PlusOutlined, MinusCircleOutlined, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

interface CategoryBlockProps {
  form: FormInstance;
  config: CategoryConfig;
}

const CategoryBlock = ({ config, form }: CategoryBlockProps) => {
  const renderFormItem = (
    item: FormItemConfig,
    namePrefix?: (string | number)[]
  ) => {
    const { name, type, label, rules, placeholder } = item;
    const displayLabel = label || name.charAt(0).toUpperCase() + name.slice(1);
    const fieldName = namePrefix ? [...namePrefix, name] : name;

    switch (type) {
      case "textarea":
        return (
          <Form.Item label={displayLabel} name={fieldName} rules={rules}>
            <Input.TextArea placeholder={placeholder} rows={3} />
          </Form.Item>
        );
      case "month":
        return (
          <Form.Item 
            label={displayLabel} 
            name={fieldName} 
            rules={rules}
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
            <RangePicker
              picker="month"
              placeholder={["开始时间", "结束时间"]}
            />
          </Form.Item>
        );
      case "input":
      default:
        return (
          <Form.Item label={displayLabel} name={fieldName} rules={rules}>
            <Input placeholder={placeholder} />
          </Form.Item>
        );
    }
  };

  // 渲染单个表单(非multiple)
  const renderSingleForm = () => {
    const rows: React.ReactElement[] = [];
    let currentRowItems: FormItemConfig[] = [];

    config.items.forEach((item, index) => {
      if (item.type === 'textarea') {
        // 先清空之前的非-textarea 字段
        if (currentRowItems.length > 0) {
          rows.push(
            <Row key={`row-${index}`} gutter={16}>
              {currentRowItems.map((rowItem) => (
                <Col span={12} key={rowItem.name}>
                  {renderFormItem(rowItem, [config.name])}
                </Col>
              ))}
            </Row>
          );
          currentRowItems = [];
        }
        // textarea 独占一行
        rows.push(
          <Row key={item.name} gutter={16}>
            <Col span={24}>
              {renderFormItem(item, [config.name])}
            </Col>
          </Row>
        );
      } else {
        currentRowItems.push(item);
      }
    });

    // 渲染剩余的非-textarea 字段
    if (currentRowItems.length > 0) {
      rows.push(
        <Row key="row-last" gutter={16}>
          {currentRowItems.map((item) => (
            <Col span={12} key={item.name}>
              {renderFormItem(item, [config.name])}
            </Col>
          ))}
        </Row>
      );
    }

    return <>{rows}</>;
  };

  // 渲染多个表单（multiple）
  const renderMultipleForm = () => (
    <Form.List name={config.name}>
      {(fields, { add, remove, move }) => (
          <>
          {fields.map((field, index) => (
            <div
              key={field.key}
              className="mb-6 p-4 border border-gray-200 rounded-md relative"
            >
              <div className="absolute top-2 right-2 flex gap-2">
                {index > 0 && (
                  <Button
                    type="text"
                    icon={<ArrowUpOutlined />}
                    onClick={() => {
                      move(index, index - 1);
                    }}
                  >
                    上移
                  </Button>
                )}
                {index < fields.length - 1 && (
                  <Button
                    type="text"
                    icon={<ArrowDownOutlined />}
                    onClick={() => {
                      move(index, index + 1);
                    }}
                  >
                    下移
                  </Button>
                )}
                {fields.length > 1 && (
                  <Button
                    type="text"
                    danger
                    icon={<MinusCircleOutlined />}
                    onClick={() => remove(field.name)}
                  >
                    删除
                  </Button>
                )}
              </div>
              <div className="text-sm text-gray-500 mb-3">#{index + 1}</div>
              {(() => {
                const rows: React.ReactElement[] = [];
                let currentRowItems: FormItemConfig[] = [];

                config.items.forEach((item, idx) => {
                  if (item.type === 'textarea') {
                    // 先清空之前的非-textarea 字段
                    if (currentRowItems.length > 0) {
                      rows.push(
                        <Row key={`row-${idx}`} gutter={16}>
                          {currentRowItems.map((rowItem) => (
                            <Col span={12} key={rowItem.name}>
                              {renderFormItem(rowItem, [field.name])}
                            </Col>
                          ))}
                        </Row>
                      );
                      currentRowItems = [];
                    }
                    // textarea 独占一行
                    rows.push(
                      <Row key={item.name} gutter={16}>
                        <Col span={24}>
                          {renderFormItem(item, [field.name])}
                        </Col>
                      </Row>
                    );
                  } else {
                    currentRowItems.push(item);
                  }
                });

                // 渲染剩余的非-textarea 字段
                if (currentRowItems.length > 0) {
                  rows.push(
                    <Row key="row-last" gutter={16}>
                      {currentRowItems.map((item) => (
                        <Col span={12} key={item.name}>
                          {renderFormItem(item, [field.name])}
                        </Col>
                      ))}
                    </Row>
                  );
                }

                return <>{rows}</>;
              })()}
            </div>
          ))}
          <Form.Item>
            <Button
              type="dashed"
              onClick={() => add()}
              block
              icon={<PlusOutlined />}
            >
              添加{config.title}
            </Button>
          </Form.Item>
        </>
      )}
    </Form.List>
  );

  return (
    <Row className="px-4">
      <Col span={4}>
        <div className="px-4 sm:px-0 sticky top-0">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            {config.title}
          </h3>
        </div>
      </Col>
      <Col span={20}>
        <div className="shadow sm:overflow-hidden sm:rounded-md space-y-6 bg-white px-4 py-5 sm:p-6">
          {config.multiple ? renderMultipleForm() : renderSingleForm()}
        </div>
      </Col>
    </Row>
  );
};

export default CategoryBlock;
