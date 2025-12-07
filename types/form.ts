import type { Rule } from "antd/es/form";

/**
 * 表单项配置接口
 */
export interface FormItemConfig {
  name: string;
  type: "input" | "textarea" | "select" | "date" | "month";
  label?: string;
  rules?: Rule[];
  placeholder?: string;
}

/**
 * 分类配置接口
 */
export interface CategoryConfig {
  title: string;
  name: string;
  multiple?: boolean;
  items: FormItemConfig[];
}
