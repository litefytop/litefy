"use client";
import * as React from "react";
import { useImageStatus } from "../utils/use-image-status";
import { XIcon } from "../icons/icon-x";
export interface ImageRootProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function ImageRoot(props: ImageRootProps) {
    return <div {...props}/>;
}
export interface ImageViewProps extends Omit<React.ComponentProps<"img">, "className"> {
    className?: string;
    src: string;
}
export function ImageView(props: ImageViewProps) {
    return (<img {...props} loading="lazy" decoding="async"/>);
}
export interface ImagePreviewProps extends Omit<React.ComponentProps<"img">, "className" | "alt"> {
    className?: string;
    src: string;
}
export function ImagePreview(props: ImagePreviewProps) {
    return (<img {...props} alt="" aria-hidden loading="lazy" decoding="async"/>);
}
export function ImageZoom(props: React.ComponentProps<"dialog">) {
    return <dialog {...props}/>;
}
export interface ImageClassNames {
    root?: string;
    view?: string;
    preview?: string;
    zoom?: string;
    full?: string;
    close?: string;
}
export interface ImageProps extends Omit<ImageViewProps, "className" | "style"> {
    className?: string;
    style?: React.CSSProperties;
    fallback?: React.ReactNode;
    loadingNode?: React.ReactNode;
    previewSrc?: string;
    fullSrc?: string;

    classNames?: ImageClassNames;
    styles?: {
        view?: React.CSSProperties;
    };
}
export function Image({ src, alt, className, style, fallback, loadingNode, previewSrc, fullSrc, classNames, styles, ...props }: ImageProps) {
    const status = useImageStatus(src);
    const [zoomed, setZoomed] = React.useState(false);
    const zoomRef = React.useRef<HTMLDialogElement>(null);
    React.useEffect(() => {
        const dialog = zoomRef.current;
        if (!dialog)
            return;
        if (zoomed && !dialog.open)
            dialog.showModal();
        else if (!zoomed && dialog.open)
            dialog.close();
    }, [zoomed]);
    const zoomable = fullSrc !== undefined && status === "success";
    const zoomHandlers = zoomable
        ? {
            role: "button",
            tabIndex: 0,
            onClick: () => setZoomed(true),
            onKeyDown: (e: React.KeyboardEvent) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setZoomed(true);
                }
            },
        }
        : undefined;
    const preview = previewSrc ? (<ImagePreview src={previewSrc} className={classNames?.preview}/>) : null;
    return (<ImageRoot {...zoomHandlers} data-zoom={zoomable ? "true" : undefined} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={style}>
      {status === "loading" && (preview ?? loadingNode)}
      {status === "failure" && fallback}
      {status === "success" && (<ImageView {...props} src={src} alt={alt} className={classNames?.view} style={styles?.view}/>)}
      {fullSrc && (<ImageZoom ref={zoomRef} aria-label={typeof alt === "string" && alt ? alt : "Image viewer"} onClose={() => setZoomed(false)} onClick={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget)
                setZoomed(false);
        }} onKeyDown={(e) => e.stopPropagation()} className={classNames?.zoom} data-zoom-viewer="true">
        {zoomed && (<>
          <button type="button" aria-label="Close" className={classNames?.close} onClick={(e) => {
                e.stopPropagation();
                setZoomed(false);
            }}>
            <XIcon/>
          </button>
          <Image className="grid" src={fullSrc} previewSrc={src} alt={alt} classNames={{ view: classNames?.full, preview: classNames?.full }}/>
        </>)}
      </ImageZoom>)}
    </ImageRoot>);
}
