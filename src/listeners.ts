export function get<T extends Element = Element>(elem: string) {
  return document.querySelector<T>(elem)!;
}

export function initListeners() {
  // Event listeners initialized in main.ts
}
