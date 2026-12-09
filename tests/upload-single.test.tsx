// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Upload, type UploadActions, type UploadItem, type UploadReject } from "../app/ui/components/upload";
import { useUploadMonitor, type UploadMonitorItem } from "../app/ui/utils/use-upload-monitor";

vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

let root: Root | null = null;

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    act(() => {
        root!.render(node);
    });
    return container;
}

function dropzoneOf(container: HTMLElement): HTMLElement {
    return container.querySelector<HTMLElement>('[role="button"]')!;
}

function drop(container: HTMLElement, names: string[]): void {
    const files = names.map((name) => new File(["x"], name, { type: name.endsWith(".png") ? "image/png" : "text/plain" }));
    const event = new Event("drop", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "dataTransfer", { value: { files } });
    act(() => {
        dropzoneOf(container).dispatchEvent(event);
    });
}

function alertText(container: HTMLElement): string {
    return container.querySelector('[role="alert"]')?.textContent ?? "";
}

class SilentXhr {
    status = 0;
    withCredentials = false;
    upload = { addEventListener: () => undefined };
    open() {}
    setRequestHeader() {}
    send() {}
    abort() {}
    addEventListener() {}
}

interface MonitorSpy {
    lists: UploadMonitorItem[][];
    removed: string[];
}

function mountMonitor(spy: MonitorSpy): HTMLElement {
    (window as unknown as { XMLHttpRequest: unknown }).XMLHttpRequest = SilentXhr;
    const Consumer = () => {
        const monitor = useUploadMonitor({ action: "mock://upload" });
        spy.lists.push(monitor.fileList);
        return (
            <Upload
                onFilesAccepted={monitor.acceptFiles}
                onFileRemove={(uid) => {
                    spy.removed.push(uid);
                    monitor.removeItem(uid);
                }}
            />
        );
    };
    return mount(<Consumer />);
}

function latestList(spy: MonitorSpy): UploadMonitorItem[] {
    return spy.lists.at(-1) ?? [];
}

describe("Upload single mode replaces the held file", () => {
    it("keeps a single item after repeated uploads, without any alert", () => {
        const spy: MonitorSpy = { lists: [], removed: [] };
        const container = mountMonitor(spy);

        drop(container, ["a.png"]);
        expect(latestList(spy).map((item) => item.file.name)).toEqual(["a.png"]);

        drop(container, ["b.png"]);
        expect(spy.removed).toHaveLength(1);
        expect(latestList(spy).map((item) => item.file.name)).toEqual(["b.png"]);
        expect(alertText(container)).toBe("");

        drop(container, ["c.png"]);
        expect(latestList(spy).map((item) => item.file.name)).toEqual(["c.png"]);
        expect(alertText(container)).toBe("");
    });

    it("keeps the first file of a multiple drop and warns once without file names", () => {
        const accepted: UploadItem[] = [];
        const rejected: UploadReject[] = [];
        const container = mount(
            <Upload
                onFilesAccepted={(items) => accepted.push(...items)}
                onFilesRejected={(rejects) => rejected.push(...rejects)}
            />,
        );

        drop(container, ["a.png", "b.png", "c.png"]);
        expect(accepted.map((item) => item.file.name)).toEqual(["a.png"]);
        expect(rejected).toHaveLength(1);
        expect(rejected[0].reason).toBe("maxCount");
        expect(alertText(container)).toBe("Only one file allowed, extra files were discarded");
    });

    it("accepts a new file after the held one is removed", () => {
        const actionsRef = React.createRef<UploadActions>();
        const accepted: UploadItem[] = [];
        const container = mount(
            <Upload
                actionsRef={actionsRef}
                onFilesAccepted={(items) => accepted.push(...items)}
            />,
        );

        drop(container, ["a.png"]);
        act(() => {
            actionsRef.current!.remove(accepted[0].uid);
        });

        drop(container, ["b.png"]);
        expect(accepted.at(-1)?.file.name).toBe("b.png");
        expect(alertText(container)).toBe("");
    });
});

describe("Upload multiple mode", () => {
    it("accumulates files and only warns when maxCount is exceeded", () => {
        const accepted: UploadItem[] = [];
        const rejected: UploadReject[] = [];
        const container = mount(
            <Upload
                multiple
                maxCount={2}
                onFilesAccepted={(items) => accepted.push(...items)}
                onFilesRejected={(rejects) => rejected.push(...rejects)}
            />,
        );

        drop(container, ["a.png"]);
        expect(alertText(container)).toBe("");
        drop(container, ["b.png"]);
        expect(accepted).toHaveLength(2);
        expect(alertText(container)).toBe("");

        drop(container, ["c.png"]);
        expect(accepted).toHaveLength(2);
        expect(rejected.at(-1)?.message).toBe("Exceeds max count of 2");
        expect(alertText(container)).toBe("Exceeds max count of 2");
    });

    it("accepts every file when maxCount is omitted", () => {
        const accepted: UploadItem[] = [];
        const container = mount(<Upload multiple onFilesAccepted={(items) => accepted.push(...items)} />);

        drop(container, ["a.png", "b.png", "c.png"]);
        expect(accepted).toHaveLength(3);
        expect(alertText(container)).toBe("");
    });
});
