"use strict";
const electron = require("electron");
function formatJson(jsonStr, indent = 2) {
  try {
    const parsed = JSON.parse(jsonStr);
    return JSON.stringify(parsed, null, indent);
  } catch (error) {
    throw new Error(`JSON 格式化失败: ${error}`);
  }
}
function minifyJson(jsonStr) {
  try {
    const parsed = JSON.parse(jsonStr);
    return JSON.stringify(parsed);
  } catch (error) {
    throw new Error(`JSON 压缩失败: ${error}`);
  }
}
function validateJson(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    return { valid: true, data };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : "未知错误"
    };
  }
}
function getJsonStats(jsonStr) {
  try {
    const parsed = JSON.parse(jsonStr);
    return {
      type: Array.isArray(parsed) ? "array" : typeof parsed,
      size: jsonStr.length,
      keys: typeof parsed === "object" && parsed !== null ? Object.keys(parsed) : [],
      depth: getJsonDepth(parsed)
    };
  } catch (error) {
    return null;
  }
}
function getJsonDepth(obj, depth = 0) {
  if (obj === null || typeof obj !== "object") {
    return depth;
  }
  const depths = Object.values(obj).map((value) => getJsonDepth(value, depth + 1));
  return depths.length > 0 ? Math.max(...depths) : depth;
}
const jsonFormatterAPI = {
  formatJson,
  minifyJson,
  validateJson,
  getJsonStats
};
electron.contextBridge.exposeInMainWorld("jsonFormatterAPI", jsonFormatterAPI);
const handlers = {
  "json-format": {
    onEnter: async (params) => {
      console.log("JSON 格式化工具被触发");
      console.log("参数:", params);
      if (typeof window !== "undefined" && window.naimo) {
        window.naimo.log.info("JSON 格式化工具已加载", { params });
      }
    }
  }
};
if (typeof module !== "undefined" && module.exports) {
  module.exports = handlers;
}
window.addEventListener("DOMContentLoaded", () => {
  console.log("JSON 格式化工具 Preload 脚本已初始化");
});
