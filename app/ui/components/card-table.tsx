"use client";
import * as React from "react";
export interface CardField<T> {
    key: keyof T & string;
    header?: React.ReactNode;
    render?: (row: T) => React.ReactNode;
    primary?: boolean;
    className?: string;
}
export interface CardTableClassNames {
    root?: string;
    item?: string;
    title?: string;
    body?: string;
    field?: string;
    fieldLabel?: string;
    fieldValue?: string;
    empty?: string;
}
export interface CardTableProps<T> extends Omit<React.ComponentProps<"ul">, "className" | "ref"> {
    data: T[];
    fields: CardField<T>[];
    rowKey?: (row: T) => string;
    empty?: React.ReactNode;
    loading?: boolean;
    className?: string;
    classNames?: CardTableClassNames;
    styles?: {
        root?: React.CSSProperties;
        item?: React.CSSProperties;
    };
}
export function CardTable<T extends object>({ data, fields, rowKey, empty, loading, className, classNames, styles, ...props }: CardTableProps<T>) {
    const primaryField = fields.find((field) => field.primary) ?? fields[0];
    const restFields = fields.filter((field) => field !== primaryField);
    const valueOf = (field: CardField<T>, row: T) => field.render ? field.render(row) : String(row[field.key] ?? "");
    return (<ul {...props} className={className} style={styles?.root}>
      {data.length === 0 ? (<li className={classNames?.empty}>{empty ?? (loading ? "Loading..." : "No data")}</li>) : (data.map((row, i) => {
        const key = rowKey ? rowKey(row) : String(i);
        return (<li key={key} className={classNames?.item} style={styles?.item}>
              {primaryField && (<span className={classNames?.title}>{valueOf(primaryField, row)}</span>)}
              {restFields.length > 0 && (<div className={classNames?.body}>
                  {restFields.map((field) => (<div key={field.key} className={[field.className, classNames?.field].filter(Boolean).join(" ")}>
                      <span className={classNames?.fieldLabel}>{field.header ?? field.key}</span>
                      <span className={classNames?.fieldValue}>{valueOf(field, row)}</span>
                    </div>))}
                </div>)}
            </li>);
    }))}
    </ul>);
}
