export const LOADER_DURATION = 2300;

// 使用有界的缓出曲线，避免后台恢复或负时间导致动画越界。
export function loadingProgress(elapsed) {
  const time = Math.max(0, Math.min(elapsed / LOADER_DURATION, 1));
  return Math.round(100 * (1 - Math.pow(1 - time, 3)));
}

export function heroProgress(scrollY, viewportHeight) {
  if (viewportHeight <= 0) return 0;
  return Math.max(0, Math.min(1, scrollY / (viewportHeight * 0.7)));
}
