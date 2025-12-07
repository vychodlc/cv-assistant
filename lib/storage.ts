// lib/storage.ts

const CV_STORAGE_KEY = "cv-assistant-data";

export interface StoredData {
  markdown: string;
  updatedAt: string;
}

/**
 * 从 localStorage 加载简历数据
 */
export function loadCV(): StoredData {
  if (typeof window === "undefined") {
    return { markdown: "", updatedAt: new Date().toISOString() };
  }

  try {
    const stored = localStorage.getItem(CV_STORAGE_KEY);
    if (!stored) {
      return { markdown: "", updatedAt: new Date().toISOString() };
    }

    const data = JSON.parse(stored) as StoredData;
    return data;
  } catch (error) {
    console.error("Failed to load CV from localStorage:", error);
    return { markdown: "", updatedAt: new Date().toISOString() };
  }
}

/**
 * 保存简历数据到 localStorage
 */
export function saveCV(data: StoredData): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    data.updatedAt = new Date().toISOString();
    localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Failed to save CV to localStorage:", error);
    return false;
  }
}

/**
 * 清空简历数据
 */
export function clearCV(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    localStorage.removeItem(CV_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Failed to clear CV from localStorage:", error);
    return false;
  }
}
