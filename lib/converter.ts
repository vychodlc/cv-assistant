// lib/converter.ts
import type { CVData } from "./cv";

// 表单数据类型
export interface FormDataType {
  profile?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  workExperience?: Array<{
    name?: string;
    position?: string;
    time?: string[];
    description?: string;
  }>;
  projectExperience?: Array<{
    name?: string;
    position?: string;
    time?: string[];
    description?: string;
  }>;
}

/**
 * 将表单数据转换为 CV 数据格式
 * @param formData 表单数据
 * @returns CV 数据结构
 */
export function convertFormDataToCV(formData: FormDataType): CVData {
  const cvData: CVData = {
    education: [],
    skills: [],
    projects: [],
    workExperience: [],
    updatedAt: new Date().toISOString(),
  };

  // 个人信息
  if (formData.profile) {
    cvData.personalInfo = {
      name: formData.profile.name || "",
      email: formData.profile.email || "",
      phone: formData.profile.phone || "",
    };
  }

  // 工作经历
  if (formData.workExperience && Array.isArray(formData.workExperience)) {
    cvData.workExperience = formData.workExperience.map((work) => ({
      company: work.name || "",
      position: work.position || "",
      startDate: work.time?.[0] || "",
      endDate: work.time?.[1] || "",
      description: work.description || "",
      achievements: [],
    }));
  }

  // 项目经历
  if (formData.projectExperience && Array.isArray(formData.projectExperience)) {
    cvData.projects = formData.projectExperience.map((project) => ({
      title: project.name || "",
      description: project.description || "",
      duration: project.time ? `${project.time[0]} - ${project.time[1]}` : "",
    }));
  }

  return cvData;
}
