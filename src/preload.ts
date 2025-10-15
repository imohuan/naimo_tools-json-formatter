/// <reference path="../typings/naimo.d.ts" />

import { contextBridge } from 'electron';

// ==================== JSON 工具 API ====================

/**
 * 格式化 JSON 字符串
 */
function formatJson(jsonStr: string, indent: number = 2): string {
  try {
    const parsed = JSON.parse(jsonStr);
    return JSON.stringify(parsed, null, indent);
  } catch (error) {
    throw new Error(`JSON 格式化失败: ${error}`);
  }
}

/**
 * 压缩 JSON 字符串
 */
function minifyJson(jsonStr: string): string {
  try {
    const parsed = JSON.parse(jsonStr);
    return JSON.stringify(parsed);
  } catch (error) {
    throw new Error(`JSON 压缩失败: ${error}`);
  }
}

/**
 * 验证 JSON 格式
 */
function validateJson(jsonStr: string): { valid: boolean; error?: string; data?: any } {
  try {
    const data = JSON.parse(jsonStr);
    return { valid: true, data };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : '未知错误'
    };
  }
}

/**
 * 获取 JSON 统计信息
 */
function getJsonStats(jsonStr: string): any {
  try {
    const parsed = JSON.parse(jsonStr);
    return {
      type: Array.isArray(parsed) ? 'array' : typeof parsed,
      size: jsonStr.length,
      keys: typeof parsed === 'object' && parsed !== null ? Object.keys(parsed) : [],
      depth: getJsonDepth(parsed)
    };
  } catch (error) {
    return null;
  }
}

/**
 * 计算 JSON 深度
 */
function getJsonDepth(obj: any, depth: number = 0): number {
  if (obj === null || typeof obj !== 'object') {
    return depth;
  }

  const depths = Object.values(obj).map(value => getJsonDepth(value, depth + 1));
  return depths.length > 0 ? Math.max(...depths) : depth;
}

// ==================== 暴露插件 API ====================

const jsonFormatterAPI = {
  formatJson,
  minifyJson,
  validateJson,
  getJsonStats
};

contextBridge.exposeInMainWorld('jsonFormatterAPI', jsonFormatterAPI);

// ==================== 功能处理器导出 ====================

/**
 * 导出功能处理器
 * 类型定义来自 naimo.d.ts
 */
const handlers = {
  'json-format': {
    onEnter: async (params: any) => {
      console.log('JSON 格式化工具被触发');
      console.log('参数:', params);

      // 发送日志
      if (typeof window !== 'undefined' && (window as any).naimo) {
        (window as any).naimo.log.info('JSON 格式化工具已加载', { params });
      }
    }
  }
};

// 使用 CommonJS 导出（Electron 环境）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = handlers;
}

// ==================== 初始化 ====================

window.addEventListener('DOMContentLoaded', () => {
  console.log('JSON 格式化工具 Preload 脚本已初始化');
});

// ==================== 类型扩展 ====================

declare global {
  interface Window {
    jsonFormatterAPI: {
      formatJson: (jsonStr: string, indent?: number) => string;
      minifyJson: (jsonStr: string) => string;
      validateJson: (jsonStr: string) => { valid: boolean; error?: string; data?: any };
      getJsonStats: (jsonStr: string) => any;
    };
  }
}
