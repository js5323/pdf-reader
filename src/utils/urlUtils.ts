/**
 * 从URL查询参数中获取指定参数值
 * @param param 参数名
 * @returns 参数值或null
 */
export const getUrlParam = (param: string): string | null => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
};

/**
 * 从URL中获取PDF文件路径
 * 支持的参数名：pdf, url, file, src
 * @returns PDF文件路径或null
 */
export const getPdfUrlFromParams = (): string | null => {
  const paramNames = ['pdf', 'url', 'file', 'src'];
  
  for (const paramName of paramNames) {
    const value = getUrlParam(paramName);
    if (value) {
      return decodeURIComponent(value);
    }
  }
  
  return null;
};

/**
 * 验证URL是否为有效的PDF URL
 * @param url URL字符串
 * @returns 是否为有效的PDF URL
 */
export const isValidPdfUrl = (url: string): boolean => {
  try {
    const urlObj = new URL(url);
    // 检查是否为http/https协议
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return false;
    }
    // 检查是否以.pdf结尾或包含pdf相关路径
    const pathname = urlObj.pathname.toLowerCase();
    return pathname.endsWith('.pdf') || pathname.includes('pdf');
  } catch {
    return false;
  }
};

/**
 * 从文件路径中提取文件名
 * @param path 文件路径
 * @returns 文件名
 */
export const getFileNameFromPath = (path: string): string => {
  try {
    const url = new URL(path);
    const pathname = url.pathname;
    const fileName = pathname.split('/').pop() || 'document.pdf';
    return decodeURIComponent(fileName);
  } catch {
    // 如果不是有效的URL，直接从路径中提取
    const fileName = path.split('/').pop() || path.split('\\').pop() || 'document.pdf';
    return fileName;
  }
};
