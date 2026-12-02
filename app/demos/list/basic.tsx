"use client";

import { List } from "@/ui/skins";

interface Article {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  reads: string;
  time: string;
  tone: string;
}

const articles: Article[] = [
  {
    id: "f-pattern",
    category: "TECHNOLOGY",
    date: "Feb 20, 2026",
    title: "How Eye-Tracking Research Shaped Modern Web Design Patterns",
    summary: "Nielsen Norman Group's seminal studies revealed users read web content in an F-shaped pattern.",
    reads: "1.2k reads",
    time: "16:30",
    tone: "bg-primary/12",
  },
  {
    id: "scan-line",
    category: "DESIGN",
    date: "Feb 18, 2026",
    title: "Content Hierarchy and the First Horizontal Scan Line",
    summary: "The first horizontal stroke of the F receives the most attention. Discover why your headline placement determines engagement rates.",
    reads: "860 reads",
    time: "14:05",
    tone: "bg-primary/8",
  },
];

function renderMedia(row: Article) {
  return <div className={`h-full w-full ${row.tone}`} aria-hidden="true" />;
}

function renderMeta(row: Article) {
  return <>{row.category} · {row.date}</>;
}

function renderHeading(row: Article) {
  return row.title;
}

function renderDescription(row: Article) {
  return row.summary;
}

function renderFooter(row: Article) {
  return row.reads;
}

function renderTime(row: Article) {
  return row.time;
}

export default function Demo() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
      <List
        aria-label="Articles"
        data={articles}
        rowKey={(row) => row.id}
        fields={[{ key: "title", primary: true }]}
        media={renderMedia}
        meta={renderMeta}
        heading={renderHeading}
        description={renderDescription}
        footer={renderFooter}
        time={renderTime}
      />
    </div>
  );
}
