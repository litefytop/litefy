export interface HighlightedCode {
  code: string;
  html: string;
  lang: string;
}

type HighlightLoader = () => Promise<HighlightedCode>;

const results = new Map<HighlightLoader, HighlightedCode>();
const tasks = new Map<HighlightLoader, Promise<HighlightedCode>>();

export function peekHighlightedCode(load: HighlightLoader): HighlightedCode | null {
  return results.get(load) ?? null;
}

export function loadHighlightedCode(load: HighlightLoader): Promise<HighlightedCode> {
  const done = results.get(load);
  if (done) return Promise.resolve(done);
  let task = tasks.get(load);
  if (!task) {
    task = load().then((value) => {
      results.set(load, value);
      tasks.delete(load);
      return value;
    });
    tasks.set(load, task);
  }
  return task;
}