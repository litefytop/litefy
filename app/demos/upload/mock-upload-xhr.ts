import * as React from "react";

class MockXMLHttpRequest {
  status = 0;
  withCredentials = false;
  private progressListeners: Array<(event: ProgressEvent) => void> = [];
  private listeners = new Map<string, Array<() => void>>();
  upload = {
    addEventListener: (type: string, listener: (event: ProgressEvent) => void) => {
      if (type === "progress") this.progressListeners.push(listener);
    },
  };
  private timer: ReturnType<typeof setInterval> | null = null;
  private loaded = 0;
  private total = 4 * 1024 * 1024;

  open() {}
  setRequestHeader() {}
  addEventListener(type: string, listener: () => void) {
    this.listeners.set(type, [...(this.listeners.get(type) ?? []), listener]);
  }
  send() {
    this.timer = setInterval(() => {
      this.loaded = Math.min(this.loaded + this.total / 25, this.total);
      const event = { lengthComputable: true, loaded: this.loaded, total: this.total } as ProgressEvent;
      for (const listener of this.progressListeners) listener(event);
      if (this.loaded >= this.total) this.finish();
    }, 120);
  }
  abort() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.emit("abort");
  }
  private finish() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.status = 200;
    this.emit("load");
  }
  private emit(type: string) {
    for (const listener of this.listeners.get(type) ?? []) listener();
  }
}

export function useMockUploadXhr() {
  React.useEffect(() => {
    const original = window.XMLHttpRequest;
    window.XMLHttpRequest = MockXMLHttpRequest as unknown as typeof XMLHttpRequest;
    return () => {
      window.XMLHttpRequest = original;
    };
  }, []);
}
