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
    name: "李昶",
    email: "vychodlc@gmail.com",
    phone: "18813002322",
  },
  workExperience: [
    {
      name: "杭州盒马网络科技有限公司",
      position: "前端开发工程师",
      time: ["2024/07", ""],
      description: `- 负责 前端组件体系建设，包括 UI 基础组件的更新和维护，以及多个业务域组件包的收拢和维护。并负责表单和表格等高级组件，优化组件能力。负责 AI 组件的知识库搭建，为 AI 生码提供基础知识信息。
- 负责 AI 文生码平台 的设计开发，实现了一句话生成实际应用的功能。通过自开发的引擎模型实现了在页面可以直接预览生成应用的效果。同时对生成页面的报错信息进行捕捉提供给 AI，可大大提升 AI 修复能力。
- 负责 低代码表单平台 的功能更新，实现了拖拽式操作和 YAML 简单配置功能，表单复用，目前存在表单超过一百个，减少了重复开发。
- 负责 H5 会场搭建平台 的开发和功能更新，优化了平台性能，增强了用户交互体验。通过埋点实现用户行为收
集，通过数据分析获取用户常用活动，提供 AI 助手帮助用户实现一键操作。`,
    },
    {
      name: "北京阿里巴巴云智能集团",
      position: "前端开发工程师（实习）",
      time: ["2023/05", "2023/10"],
      description: `- 负责并完成了阿里云机器学习平台（PAI）的深度学习容器（DLC）轻量化系统的重构工作。使用React 框架完成了组件化开发，将表单、表格组件化，实现了可配置复用
- 负责DSW平台Copilot 助手的开发，实现了流式输出和浏览器存储，并封装成组件在团队中其他平台实现复用
- 在24届“实”力Hackathon阿里云实习生代码大赛AIGC创意挑战赛中，获得“优秀奖”`,
    },
    {
      name: "北京银河智维科技有限公司",
      position: "前端开发工程师（实习）",
      time: ["2019/07", "2020/08"],
      description: `- 基于公司的运维数据和运维流程，设计了供运维人员使用的工作平台，使用 Vue.js 完成了运维系统web端的开发以及部署上线，使用 PyQt5 完成了运维系统客户端的开发以及打包发布使用
- 根据运维人员的不同工作场景，完成了多个子系统。通过与数据库进行数据交互，利用数据可视化将数据进行更清晰明了地展示，通过高效的流程管理设计为运维人员的工作提供了非常大的效率提升`,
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
