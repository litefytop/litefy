"use client";

import { List } from "@/ui/skins";

interface Article {
  id: string;
  category: string;
  title: string;
  tone: string;
}

const articles: Article[] = [
  {
    id: "f-pattern",
    category: "TECHNOLOGY · Feb 20",
    title: "How eye-tracking shaped web design",
    tone: "bg-primary/12",
  },
  {
    id: "scan-line",
    category: "DESIGN · Feb 18",
    title: "Content hierarchy and the first scan line",
    tone: "bg-primary/8",
  },
];

function renderMedia(row: Article) {
  return <div className={`h-full w-full ${row.tone}`} aria-hidden="true" />;
}

function renderMeta(row: Article) {
  return row.category;
}

function renderHeading(row: Article) {
  return row.title;
}

export default function Demo() {
  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center">
      <List
        aria-label="Articles"
        data={articles}
        rowKey={(row) => row.id}
        fields={[{ key: "title", primary: true }]}
        orientation="vertical"
        card
        media={renderMedia}
        meta={renderMeta}
        heading={renderHeading}
      />
    </div>
  );
}
