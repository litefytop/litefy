import * as React from "react";


export interface ChartInteraction {
    hover: number | null;
    setHover: (index: number | null) => void;
    legendHover: number | null;
    setLegendHover: (index: number | null) => void;
    hidden: ReadonlySet<number>;
    toggleHidden: (index: number) => void;
}

export function useChartInteraction(): ChartInteraction {
    const [hover, setHover] = React.useState<number | null>(null);
    const [legendHover, setLegendHover] = React.useState<number | null>(null);
    const [hidden, setHidden] = React.useState<ReadonlySet<number>>(() => new Set());
    const toggleHidden = React.useCallback((index: number) => {
        setHidden((prev) => {
            const next = new Set(prev);
            if (next.has(index))
                next.delete(index);
            else
                next.add(index);
            return next;
        });
    }, []);
    return { hover, setHover, legendHover, setLegendHover, hidden, toggleHidden };
}

export function chartDimmed(
    hover: number | null,
    legendHover: number | null,
    category: number,
    series: number,
): boolean {
    return (hover !== null && hover !== category) || (legendHover !== null && legendHover !== series);
}
