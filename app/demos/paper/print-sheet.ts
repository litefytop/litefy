// 只打印这一块：把节点克隆进隐藏 iframe，连同当前样式层一起写进去，
// 页边距归零——站点其余部分不会进纸。
// 不写 `@page size`：CSS 一旦声明 size 就是对话框的硬性指定，纸张与方向
// 无法在打印机里改。纸张类自带物理尺寸（如 A5 横向 210×148mm），对话框
// 默认 A4 纵向时检验单占上半张，装了 A5 纸在对话框改成 A5 横向即铺满，
// 缩放保持 100% 不放大。
// 只在桌面用：iOS / iPadOS 的 iframe 打印会把父页面送进打印面板，Android
// Chrome 的 afterprint 在面板还开着时就触发，清理逻辑会提前拆掉 iframe。
// 演示件的按钮按 pointer-coarse 隐藏，这里不做 UA 嗅探。
export function printSheet(node: HTMLElement | null) {
  if (!node) return;

  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;inset-block-start:0;inset-inline-start:-10000px;width:0;height:0;border:0";
  document.body.append(frame);

  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win) {
    frame.remove();
    return;
  }

  // 样式表按绝对地址重写：iframe 是 about:blank，相对 href 在那里解析不到。
  const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
    .map((element) =>
      element instanceof HTMLLinkElement
        ? `<link rel="stylesheet" href="${new URL(element.getAttribute("href") ?? "", location.href).href}">`
        : element.outerHTML,
    )
    .join("");

  doc.open();
  doc.write(
    `<!doctype html><html><head><meta charset="utf-8">${styles}` +
      `<style>@page{margin:0}html,body{margin:0;padding:0;background:#fff}</style>` +
      `</head><body>${node.outerHTML}</body></html>`,
  );
  doc.close();

  const pending = Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'))
    .filter((link) => !link.sheet)
    .map(
      (link) =>
        new Promise<void>((resolve) => {
          link.addEventListener("load", () => resolve(), { once: true });
          link.addEventListener("error", () => resolve(), { once: true });
        }),
    );

  void (async () => {
    await Promise.all(pending);
    await doc.fonts?.ready;
    win.addEventListener("afterprint", () => frame.remove(), { once: true });
    win.focus();
    win.print();
    setTimeout(() => frame.remove(), 60_000);
  })();
}
