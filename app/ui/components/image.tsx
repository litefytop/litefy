"use client";
import * as React from "react";
import { XIcon } from "../icons/icon-x";
import { Button } from "./button";
type ImageStatus = "loading" | "success" | "failure";
function useImageStatus(src?: string): ImageStatus {
    const [status, setStatus] = React.useState<ImageStatus>(() => (src ? "loading" : "failure"));
    const [prevSrc, setPrevSrc] = React.useState(src);
    if (prevSrc !== src) {
        setPrevSrc(src);
        setStatus(src ? "loading" : "failure");
    }
    React.useEffect(() => {
        if (!src)
            return;
        let isActive = true;
        const img = new window.Image();
        const handleLoad = () => {
            if (isActive) {
                React.startTransition(() => setStatus("success"));
            }
        };
        const handleError = () => {
            if (isActive) {
                React.startTransition(() => setStatus("failure"));
            }
        };
        img.addEventListener("load", handleLoad);
        img.addEventListener("error", handleError);
        img.src = src;
        return () => {
            isActive = false;
            img.removeEventListener("load", handleLoad);
            img.removeEventListener("error", handleError);
        };
    }, [src]);
    return status;
}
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
    const zoomDownRef = React.useRef(false);
    const zoomUpRef = React.useRef(false);
    const handleZoomPointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
        zoomDownRef.current = e.target === zoomRef.current;
        zoomUpRef.current = false;
    };
    const handleZoomPointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
        zoomUpRef.current = e.target === zoomRef.current;
    };
    const handleZoomClick = (e: React.MouseEvent<HTMLDialogElement>) => {
        e.stopPropagation();
        if (e.target === e.currentTarget && zoomDownRef.current && zoomUpRef.current)
            setZoomed(false);
        zoomDownRef.current = false;
        zoomUpRef.current = false;
    };
    const preview = previewSrc ? (<ImagePreview src={previewSrc} className={classNames?.preview}/>) : null;
    return (<ImageRoot {...zoomHandlers} data-zoom={zoomable ? "true" : undefined} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={style}>
      {status === "loading" && (preview ?? loadingNode)}
      {status === "failure" && fallback}
      {status === "success" && (<ImageView {...props} src={src} alt={alt} className={classNames?.view} style={styles?.view}/>)}
      {fullSrc && (<ImageZoom ref={zoomRef} aria-label={typeof alt === "string" && alt ? alt : "Image viewer"} onClose={() => setZoomed(false)} onPointerDown={handleZoomPointerDown} onPointerUp={handleZoomPointerUp} onClick={handleZoomClick} onKeyDown={(e) => e.stopPropagation()} className={classNames?.zoom} data-zoom-viewer="true">
        {zoomed && (<>
          <Button type="button" aria-label="Close" className={classNames?.close} onClick={(e) => {
                e.stopPropagation();
                setZoomed(false);
            }}>
            <XIcon/>
          </Button>
          <Image className="grid" src={fullSrc} previewSrc={src} alt={alt} classNames={{ view: classNames?.full, preview: classNames?.full }}/>
        </>)}
      </ImageZoom>)}
    </ImageRoot>);
}