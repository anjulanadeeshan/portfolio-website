export type ToastInput = {
  topic: string; // a new toast replaces an open one about the same topic
  tone?: "success" | "error";
  code: string;
  message: string;
  onRetry?: () => void;
  onClose?: () => void;
};
export type Toast = ToastInput & { id: number };

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const none: Toast[] = [];

function set(next: Toast[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

// Shows a message in the corner of the page. Successes close by themselves, errors stay until closed.
export function toast(input: ToastInput) {
  set([...toasts.filter(({ topic }) => topic !== input.topic), { ...input, id: nextId++ }]);
}

export function closeToast(id: number) {
  const closing = toasts.find((t) => t.id === id);
  if (!closing) return;
  set(toasts.filter((t) => t !== closing));
  closing.onClose?.();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
export const getToasts = () => toasts;
export const getServerToasts = () => none;
