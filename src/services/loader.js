let loadingCount = 0;
let listener = null;

export function setLoaderListener(fn) {
  listener = fn;
}

export function startLoading() {
  loadingCount += 1;
  if (listener) listener(loadingCount > 0);
}

export function stopLoading() {
  loadingCount = Math.max(0, loadingCount - 1);
  if (listener) listener(loadingCount > 0);
}
