import type { CategoryConfig } from "@/types";

export const profileSchema: CategoryConfig[] = [
  {
    title: "个人信息",
    name: "profile",
    items: [
      {
        name: "name",
        type: "input",
        label: "姓名",
      },
      {
        name: "email",
        type: "input",
        label: "邮箱",
      },
      {
        name: "phone",
        type: "input",
        label: "电话",
      },
    ],
  },
  {
    title: "工作经历",
    name: "workExperience",
    multiple: true,
    items: [
      {
        name: "name",
        type: "input",
        label: "公司名称",
      },
      {
        name: "position",
        type: "input",
        label: "岗位",
      },
      {
        name: "time",
        type: "month",
        label: "工作时间",
      },
      {
        name: "description",
        type: "textarea",
        label: "工作内容",
      },
    ],
  },
  {
    title: "项目经历",
    name: "projectExperience",
    multiple: true,
    items: [
      {
        name: "name",
        type: "input",
        label: "项目名称",
      },
      {
        name: "position",
        type: "input",
        label: "岗位",
      },
      {
        name: "time",
        type: "month",
        label: "项目时间",
      },
      {
        name: "description",
        type: "textarea",
        label: "项目内容",
      },
    ],
  },
];

export const defaultValue = {
  profile: {
    name: "张三",
    email: "xxx@abc.com",
    phone: "18888888888",
  },
  workExperience: [
    {
      name: "阿里巴巴",
      position: "前端开发",
      time: ["2015/01", "2016/01"],
      description: `- 优化项目，提升项目性能
        - 优化项目，提升项目性能
        - 优化项目，提升项目性能`,
    },
    {
      name: "腾讯",
      position: "前端开发",
      time: ["2016/01", "2017/01"],
      description: `- 优化项目，提升项目性能
        - 优化项目，提升项目性能
        - 优化项目，提升项目性能`,
    },
    {
      name: "百度",
      position: "前端开发",
      time: ["2017/01", "2018/01"],
      description: `- 优化项目，提升项目性能
        - 优化项目，提升项目性能
        - 优化项目，提升项目性能`,
    },
  ],
  projectExperience: [
    {
      name: "电商平台重构项目",
      position: "前端负责人",
      time: ["2020/03", "2020/12"],
      description: `
        - 负责整体架构设计与技术选型
        - 带领团队完成核心模块开发
        - 性能优化，首屏加载时间减少40%
      `,
    },
    {
      name: "智能推荐系统",
      position: "全栈工程师",
      time: ["2019/06", "2020/02"],
      description: `
        - 设计并实现推荐算法前端展示
        - 优化用户交互体验
        - 接入A/B测试系统
      `,
    },
  ],
};
