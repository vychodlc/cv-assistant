// lib/cv.ts
import { z } from "zod";

// 个人信息
export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location?: string;
  summary?: string;
}

// 教育背景
export interface Education {
  school: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

// 技能
export interface Skill {
  category: string;
  items: string[];
}

// 项目经历
export interface ProjectExperience {
  title: string;
  description: string;
  highlights: string[];
  challenge: string;
  suggestion: string;
  technologies?: string[];
  duration?: string;
}

// 工作经历
export interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
}

// 完整简历数据结构
export interface CVData {
  personalInfo?: PersonalInfo;
  education: Education[];
  skills: Skill[];
  projects: ProjectExperience[];
  workExperience: WorkExperience[];
  updatedAt: string;
}

// Zod 验证 schema
export const ProjectExperienceSchema = z.object({
  title: z.string(),
  description: z.string(),
  highlights: z.array(z.string()).min(1),
  challenge: z.string(),
  suggestion: z.string(),
  technologies: z.array(z.string()).optional(),
  duration: z.string().optional(),
});

// 格式化完整简历为 Markdown
export function formatCV(cv: CVData): string {
  let markdown = "";

  // 个人信息
  if (cv.personalInfo) {
    markdown += `# ${cv.personalInfo.name}\n\n`;
    markdown += `📧 ${cv.personalInfo.email} | 📱 ${cv.personalInfo.phone}`;
    if (cv.personalInfo.location) {
      markdown += ` | 📍 ${cv.personalInfo.location}`;
    }
    markdown += "\n\n";
    if (cv.personalInfo.summary) {
      markdown += `> ${cv.personalInfo.summary}\n\n`;
    }
  }

  // 教育背景
  if (cv.education.length > 0) {
    markdown += "## 🎓 教育背景\n\n";
    cv.education.forEach((edu) => {
      markdown += `### ${edu.school}\n`;
      markdown += `**${edu.degree} - ${edu.major}** | ${edu.startDate} - ${edu.endDate}`;
      if (edu.gpa) {
        markdown += ` | GPA: ${edu.gpa}`;
      }
      markdown += "\n\n";
    });
  }

  // 技能
  if (cv.skills.length > 0) {
    markdown += "## 💡 专业技能\n\n";
    cv.skills.forEach((skill) => {
      markdown += `**${skill.category}：** ${skill.items.join("、")}\n\n`;
    });
  }

  // 项目经历
  if (cv.projects.length > 0) {
    markdown += "## 💼 项目经历\n\n";
    cv.projects.forEach((project, index) => {
      markdown += `### ${index + 1}. ${project.title}`;
      if (project.duration) {
        markdown += ` | ${project.duration}`;
      }
      markdown += "\n\n";
      markdown += `${project.description}\n\n`;
      
      if (project.technologies && project.technologies.length > 0) {
        markdown += `**技术栈：** ${project.technologies.join("、")}\n\n`;
      }
      
      markdown += `[!highlight] ${project.highlights.join(" | ")}\n\n`;
      markdown += `[!challenge] ${project.challenge}\n\n`;
      markdown += `[!suggestion] ${project.suggestion}\n\n`;
    });
  }

  // 工作经历
  if (cv.workExperience.length > 0) {
    markdown += "## 👔 工作经历\n\n";
    cv.workExperience.forEach((work) => {
      markdown += `### ${work.company} - ${work.position}\n`;
      markdown += `${work.startDate} - ${work.endDate}\n\n`;
      markdown += `${work.description}\n\n`;
      if (work.achievements.length > 0) {
        work.achievements.forEach((achievement) => {
          markdown += `- ${achievement}\n`;
        });
        markdown += "\n";
      }
    });
  }

  if (!markdown) {
    return "# 开始创建你的简历\n\n输入你的工作内容，AI 将帮你提炼项目经历、亮点和优化建议。";
  }

  return markdown.trim();
}

// 初始化空简历
export function createEmptyCV(): CVData {
  return {
    education: [],
    skills: [],
    projects: [],
    workExperience: [],
    updatedAt: new Date().toISOString(),
  };
}
