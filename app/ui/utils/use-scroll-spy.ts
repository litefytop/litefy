"use client";
import * as React from "react";
/**
 * Which of the given document ids are on screen right now.
 *
 * An id is active when its element sits fully inside the viewport; when none does, the one whose
 * top edge is nearest the viewport top carries the reading, so a long block that fills the screen
 * still reports its start. Targets are looked up by id on every pass, so entries may be mounted,
 * reordered or removed without re-registering anything.
 */
export function useScrollSpy(ids: readonly string[]): string[] {
    const [activeIds, setActiveIds] = React.useState<string[]>([]);
    React.useEffect(() => {
        if (ids.length === 0)
            return;
        let frame = 0;
        const compute = () => {
            frame = 0;
            const targets = ids
                .map((id) => {
                    const el = document.getElementById(id);
                    return el ? { id, rect: el.getBoundingClientRect() } : null;
                })
                .filter((target): target is { id: string; rect: DOMRect } => target !== null && target.rect.height > 0);
            if (targets.length === 0) {
                setActiveIds((prev) => prev.length === 0 ? prev : []);
                return;
            }
            const vh = window.innerHeight;
            const active = targets.filter(({ rect }) => rect.top >= 0 && rect.bottom <= vh);
            if (active.length === 0) {
                let closest: { id: string; rect: DOMRect } | null = null;
                let min = Number.MAX_VALUE;
                for (const target of targets) {
                    const d = Math.abs(target.rect.top);
                    if (d < min) {
                        closest = target;
                        min = d;
                    }
                }
                setActiveIds((prev) => {
                    const next = closest ? [closest.id] : [];
                    return prev.length === next.length && prev[0] === next[0] ? prev : next;
                });
                return;
            }
            setActiveIds((prev) => {
                const next = active.map(({ id }) => id);
                return prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next;
            });
        };
        const schedule = () => {
            if (!frame)
                frame = requestAnimationFrame(compute);
        };
        compute();
        window.addEventListener("scroll", schedule, { passive: true, capture: true });
        window.addEventListener("resize", schedule);
        const mounted = new ResizeObserver(schedule);
        mounted.observe(document.body);
        return () => {
            window.removeEventListener("scroll", schedule, { capture: true });
            window.removeEventListener("resize", schedule);
            mounted.disconnect();
            if (frame)
                cancelAnimationFrame(frame);
        };
    }, [ids]);
    return activeIds;
}
