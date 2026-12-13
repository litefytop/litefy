import * as React from "react";

/* 图表族共享的交互状态机（蓝图 app/ui/utils/chart-scaffold.md）：
   类目悬停 / 图例悬停 / 系列隐藏三态 + 压暗判定，八个图表骨架共用；
   几何与绘制不进本文件（chart-kit / use-chart-palette 各管各的）。 */

export interface ChartInteraction {
    /** 类目索引上的悬停（bar 横轴 / donut 扇区等） */
    hover: number | null;
    setHover: (index: number | null) => void;
    /** 系列索引上的图例悬停 */
    legendHover: number | null;
    setLegendHover: (index: number | null) => void;
    /** 被图例点掉的系列索引集合 */
    hidden: ReadonlySet<number>;
    /** 图例点按增删一个隐藏索引 */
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

/** 压暗判定：类目悬停与图例悬停各自独占高亮，其余压暗；不参与的一轴传 null。 */
export function chartDimmed(
    hover: number | null,
    legendHover: number | null,
    category: number,
    series: number,
): boolean {
    return (hover !== null && hover !== category) || (legendHover !== null && legendHover !== series);
}
