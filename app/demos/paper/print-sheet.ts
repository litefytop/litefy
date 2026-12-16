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
