/// <reference path="../typings/naimo.d.ts" />

import './style.css';

// ==================== 类型定义 ====================

interface StatusType {
  icon: string;
  text: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

// ==================== 热重载 ====================
if (import.meta.hot) {
  import.meta.hot.on('preload-changed', async (data) => {
    console.log('📝 检测到 preload 变化:', data);
    console.log('🔨 正在触发 preload 构建...');
    try {
      const response = await fetch('/__preload_build');
      const result = await response.json();
      if (result.success) {
        console.log('✅ Preload 构建完成');
        await window.naimo.hot()
        console.log('🔄 Preload 热重载完成');
        location.reload()
      } else {
        console.error('❌ Preload 构建失败');
      }
    } catch (error) {
      console.error('❌ 触发 preload 构建失败:', error);
    }
  })
}

// ==================== DOM 元素 ====================

let inputJson: HTMLTextAreaElement;
let outputJson: HTMLTextAreaElement;
let inputStats: HTMLElement;
let outputStats: HTMLElement;
let indentSelect: HTMLSelectElement;

// ==================== 工具函数 ====================

/**
 * 更新状态栏信息
 */
function updateStatus(_status: StatusType): void {
  // 已移除底部左侧状态提示，保留占位函数以兼容调用
}

/**
 * 更新字符统计
 */
function updateStats(): void {
  if (inputStats && inputJson) {
    const inputLength = inputJson.value.length;
    inputStats.textContent = `${inputLength.toLocaleString()} 字符`;
  }

  if (outputStats && outputJson) {
    const outputLength = outputJson.value.length;
    outputStats.textContent = `${outputLength.toLocaleString()} 字符`;
  }
}

/**
 * 获取缩进字符
 */
function getIndent(): string | number {
  const value = indentSelect.value;
  if (value === 'tab') return '\t';
  return parseInt(value);
}

/**
 * 格式化 JSON
 */
function formatJson(): void {
  try {
    const input = inputJson.value.trim();

    if (!input) {
      updateStatus({
        icon: '⚠️',
        text: '请输入 JSON 数据',
        type: 'warning'
      });
      outputJson.value = '';
      inputJson.classList.add('shake');
      setTimeout(() => inputJson.classList.remove('shake'), 300);
      return;
    }

    // 解析 JSON
    const parsed = JSON.parse(input);

    // 格式化输出
    const formatted = JSON.stringify(parsed, null, getIndent());
    outputJson.value = formatted;

    updateStatus({
      icon: '✅',
      text: `JSON 格式化成功 - ${Object.keys(parsed).length || 0} 个键`,
      type: 'success'
    });

    updateStats();
    naimo.log.info('JSON 格式化成功');

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    outputJson.value = `❌ JSON 格式错误:\n\n${errorMessage}\n\n请检查 JSON 语法是否正确。`;

    updateStatus({
      icon: '❌',
      text: `格式化失败: ${errorMessage}`,
      type: 'error'
    });

    outputJson.classList.add('shake');
    setTimeout(() => outputJson.classList.remove('shake'), 300);

    naimo.log.error('JSON 格式化失败', error);
  }
}

/**
 * 压缩 JSON
 */
function minifyJson(): void {
  try {
    const input = inputJson.value.trim();

    if (!input) {
      updateStatus({
        icon: '⚠️',
        text: '请输入 JSON 数据',
        type: 'warning'
      });
      outputJson.value = '';
      return;
    }

    // 解析并压缩
    const parsed = JSON.parse(input);
    const minified = JSON.stringify(parsed);
    outputJson.value = minified;

    const reduction = ((1 - minified.length / input.length) * 100).toFixed(1);
    updateStatus({
      icon: '🔥',
      text: `JSON 压缩成功 - 减少 ${reduction}% 体积`,
      type: 'success'
    });

    updateStats();
    naimo.log.info('JSON 压缩成功');

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    outputJson.value = `❌ JSON 格式错误:\n\n${errorMessage}`;

    updateStatus({
      icon: '❌',
      text: `压缩失败: ${errorMessage}`,
      type: 'error'
    });

    naimo.log.error('JSON 压缩失败', error);
  }
}

/**
 * 验证 JSON
 */
function validateJson(): void {
  try {
    const input = inputJson.value.trim();

    if (!input) {
      updateStatus({
        icon: '⚠️',
        text: '请输入 JSON 数据',
        type: 'warning'
      });
      return;
    }

    const parsed = JSON.parse(input);
    const type = Array.isArray(parsed) ? '数组' : typeof parsed === 'object' ? '对象' : typeof parsed;
    const size = JSON.stringify(parsed).length;

    let info = `✅ JSON 格式正确!\n\n`;
    info += `📊 类型: ${type}\n`;
    info += `📏 大小: ${size.toLocaleString()} 字节\n`;

    if (typeof parsed === 'object' && parsed !== null) {
      if (Array.isArray(parsed)) {
        info += `📝 元素数量: ${parsed.length}\n`;
      } else {
        info += `🔑 键数量: ${Object.keys(parsed).length}\n`;
        info += `📋 键列表: ${Object.keys(parsed).join(', ')}\n`;
      }
    }

    outputJson.value = info;

    updateStatus({
      icon: '✅',
      text: 'JSON 验证通过 - 格式正确',
      type: 'success'
    });

    naimo.log.info('JSON 验证通过');

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    outputJson.value = `❌ JSON 验证失败:\n\n${errorMessage}\n\n错误位置: ${getErrorPosition(errorMessage)}`;

    updateStatus({
      icon: '❌',
      text: `验证失败: ${errorMessage}`,
      type: 'error'
    });

    naimo.log.error('JSON 验证失败', error);
  }
}

/**
 * 获取错误位置信息
 */
function getErrorPosition(errorMessage: string): string {
  const positionMatch = errorMessage.match(/position (\d+)/);
  if (positionMatch) {
    return `第 ${positionMatch[1]} 个字符附近`;
  }
  return '未知位置';
}

/**
 * 清空内容
 */
function clearContent(): void {
  inputJson.value = '';
  outputJson.value = '';
  updateStats();
  updateStatus({
    icon: '🗑️',
    text: '内容已清空',
    type: 'info'
  });
  naimo.log.info('内容已清空');
}

/**
 * 复制结果
 */
async function copyResult(): Promise<void> {
  try {
    const output = outputJson.value;

    if (!output) {
      updateStatus({
        icon: '⚠️',
        text: '没有可复制的内容',
        type: 'warning'
      });
      return;
    }

    // 使用 Naimo API 复制到剪贴板
    await naimo.clipboard.writeText(output);

    updateStatus({
      icon: '✅',
      text: '已复制到剪贴板',
      type: 'success'
    });

    await naimo.system.notify('已复制到剪贴板', 'JSON 格式化工具');
    naimo.log.info('内容已复制到剪贴板');

  } catch (error) {
    updateStatus({
      icon: '❌',
      text: '复制失败',
      type: 'error'
    });
    naimo.log.error('复制失败', error);
  }
}

// ==================== 事件处理 ====================

/**
 * 设置键盘快捷键
 */
function setupKeyboardShortcuts(): void {
  document.addEventListener('keydown', (e) => {
    // Ctrl+F - 格式化
    if (e.ctrlKey && e.key === 'f') {
      e.preventDefault();
      formatJson();
    }

    // Ctrl+M - 压缩
    if (e.ctrlKey && e.key === 'm') {
      e.preventDefault();
      minifyJson();
    }

    // Ctrl+V 被系统占用，改为 Ctrl+Shift+V - 验证
    if (e.ctrlKey && e.shiftKey && e.key === 'V') {
      e.preventDefault();
      validateJson();
    }

    // Ctrl+L - 清空
    if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      clearContent();
    }
  });
}

/**
 * 设置可拖拽分隔线
 */
function setupResizer(): void {
  const resizer = document.getElementById('resizer');
  const leftPanel = document.getElementById('leftPanel');
  const rightPanel = document.getElementById('rightPanel');

  if (!resizer || !leftPanel || !rightPanel) return;

  let isResizing = false;
  let startX = 0;
  let startLeftWidth = 0;

  // 鼠标按下开始拖拽
  resizer.addEventListener('mousedown', (e: MouseEvent) => {
    isResizing = true;
    startX = e.clientX;
    startLeftWidth = leftPanel.offsetWidth;
    resizer.classList.add('dragging');
    (leftPanel.parentElement as HTMLElement).classList.add('resizing');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });

  // 鼠标移动
  document.addEventListener('mousemove', (e: MouseEvent) => {
    if (!isResizing) return;

    const containerWidth = (leftPanel.parentElement as HTMLElement).offsetWidth;
    const deltaX = e.clientX - startX;
    let newLeftWidth = startLeftWidth + deltaX;

    // 限制最小宽度
    const minWidth = 80;
    const maxWidth = containerWidth - minWidth - 5; // 减去分隔线宽度

    // 当宽度小于 80px 时隐藏左侧面板
    if (newLeftWidth < minWidth) {
      leftPanel.classList.add('hidden');
      leftPanel.style.flex = '0 0 0';
      rightPanel.style.flex = '1';
      return;
    }

    // 当右侧宽度小于 80px 时隐藏右侧面板
    const newRightWidth = containerWidth - newLeftWidth - 5;
    if (newRightWidth < minWidth) {
      rightPanel.classList.add('hidden');
      rightPanel.style.flex = '0 0 0';
      leftPanel.style.flex = '1';
      return;
    }

    // 正常调整大小
    leftPanel.classList.remove('hidden');
    rightPanel.classList.remove('hidden');

    newLeftWidth = Math.max(minWidth, Math.min(newLeftWidth, maxWidth));
    const leftFlexBasis = (newLeftWidth / containerWidth) * 100;
    const rightFlexBasis = 100 - leftFlexBasis;

    leftPanel.style.flex = `0 0 ${leftFlexBasis}%`;
    rightPanel.style.flex = `0 0 ${rightFlexBasis}%`;
  });

  // 鼠标松开结束拖拽
  document.addEventListener('mouseup', () => {
    if (isResizing) {
      isResizing = false;
      resizer.classList.remove('dragging');
      (leftPanel.parentElement as HTMLElement).classList.remove('resizing');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  });

  // 双击分隔线恢复默认布局
  resizer.addEventListener('dblclick', () => {
    leftPanel.classList.remove('hidden');
    rightPanel.classList.remove('hidden');
    leftPanel.style.flex = '1';
    rightPanel.style.flex = '1';
  });
}

// ==================== 应用初始化 ====================

async function initApp(): Promise<void> {
  console.log('JSON 格式化工具初始化...');

  // 获取 DOM 元素
  inputJson = document.getElementById('inputJson') as HTMLTextAreaElement;
  outputJson = document.getElementById('outputJson') as HTMLTextAreaElement;
  inputStats = document.getElementById('inputStats') as HTMLElement;
  outputStats = document.getElementById('outputStats') as HTMLElement;
  indentSelect = document.getElementById('indentSelect') as HTMLSelectElement;

  // 绑定按钮事件
  document.getElementById('formatBtn')?.addEventListener('click', formatJson);
  document.getElementById('minifyBtn')?.addEventListener('click', minifyJson);
  document.getElementById('validateBtn')?.addEventListener('click', validateJson);
  document.getElementById('clearBtn')?.addEventListener('click', clearContent);
  document.getElementById('copyBtn')?.addEventListener('click', copyResult);

  // 监听输入变化
  inputJson.addEventListener('input', updateStats);
  outputJson.addEventListener('input', updateStats);

  // 设置键盘快捷键
  setupKeyboardShortcuts();

  // 设置可拖拽分隔线
  setupResizer();

  // 初始化统计
  updateStats();

  // 尝试从剪贴板读取内容
  try {
    const clipboardText = await naimo.clipboard.readText();
    if (clipboardText && (clipboardText.trim().startsWith('{') || clipboardText.trim().startsWith('['))) {
      inputJson.value = clipboardText;
      updateStats();
      updateStatus({
        icon: '📋',
        text: '已从剪贴板加载 JSON 数据',
        type: 'info'
      });
    }
  } catch (error) {
    console.log('无法读取剪贴板内容');
  }

  naimo.log.info('JSON 格式化工具初始化完成');
}

// ==================== 入口 ====================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
