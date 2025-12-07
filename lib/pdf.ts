// lib/pdf.ts
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/**
 * 将 HTML 元素转换为 PDF 并下载
 * @param elementId 要转换的 HTML 元素 ID
 * @param filename 下载的文件名（不含扩展名）
 */
export async function downloadPDF(elementId: string, filename: string = "简历"): Promise<void> {
  const element = document.getElementById(elementId);
  
  if (!element) {
    console.error(`找不到 ID 为 ${elementId} 的元素`);
    throw new Error(`Element with ID "${elementId}" not found`);
  }

  try {
    // 克隆元素以避免影响原始 DOM
    const clonedElement = element.cloneNode(true) as HTMLElement;
    clonedElement.style.position = 'absolute';
    clonedElement.style.left = '-9999px';
    clonedElement.style.top = '0';
    document.body.appendChild(clonedElement);

    // 使用 html2canvas 将 DOM 转换为 canvas
    const canvas = await html2canvas(clonedElement, {
      scale: 2, // 降低 scale 提高性能和兼容性
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      onclone: (clonedDoc) => {
        // 移除可能导致问题的样式
        const clonedBody = clonedDoc.body;
        const allElements = clonedBody.getElementsByTagName('*');
        
        for (let i = 0; i < allElements.length; i++) {
          const el = allElements[i] as HTMLElement;
          const computedStyle = window.getComputedStyle(el);
          
          // 将计算后的样式应用到元素上，避免 lab() 等不支持的函数
          el.style.color = computedStyle.color;
          el.style.backgroundColor = computedStyle.backgroundColor;
          el.style.borderColor = computedStyle.borderColor;
        }
      },
    });

    // 移除克隆的元素
    document.body.removeChild(clonedElement);

    const imgData = canvas.toDataURL("image/png");
    
    // 创建 PDF（A4 尺寸）
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // A4 尺寸：210mm x 297mm
    const pdfWidth = 210;
    const pdfHeight = 297;
    const margin = 10;
    const contentWidth = pdfWidth - 2 * margin;
    
    // 计算图片在 PDF 中的尺寸
    const imgWidth = contentWidth;
    const imgHeight = (canvas.height * contentWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = margin;

    // 添加第一页
    pdf.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight);
    heightLeft -= (pdfHeight - 2 * margin);

    // 如果内容超过一页，添加更多页面
    while (heightLeft > 0) {
      position = -(pdfHeight - 2 * margin - heightLeft);
      pdf.addPage();
      pdf.addImage(imgData, "PNG", margin, position + margin, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 2 * margin);
    }

    // 下载 PDF
    pdf.save(`${filename}.pdf`);
  } catch (error) {
    console.error("生成 PDF 失败:", error);
    throw error;
  }
}
