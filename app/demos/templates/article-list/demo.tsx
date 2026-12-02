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
  cover: string;
}

const ARTICLES: Article[] = [
  {
    id: "f-pattern",
    category: "TECHNOLOGY",
    date: "Feb 20, 2026",
    title: "How Eye-Tracking Research Shaped Modern Web Design Patterns",
    summary: "Nielsen Norman Group's studies revealed that users read web content in an F-shaped pattern.",
    reads: "1.2k reads",
    time: "16:30",
    cover: "https://picsum.photos/seed/article-f-pattern/320/240",
  },
  {
    id: "scan-line",
    category: "DESIGN",
    date: "Feb 18, 2026",
    title: "Content Hierarchy and the First Horizontal Scan Line",
    summary: "The first horizontal stroke of the F receives the most attention. Headline placement decides engagement.",
    reads: "860 reads",
    time: "14:05",
    cover: "https://picsum.photos/seed/article-scan-line/320/240",
  },
  {
    id: "reading-width",
    category: "TYPOGRAPHY",
    date: "Feb 14, 2026",
    title: "Why Reading Width Matters More Than Font Size",
    summary: "A measured line length lets the eye return to the next row without losing its place in dense articles.",
    reads: "640 reads",
    time: "11:20",
    cover: "https://picsum.photos/seed/article-reading-width/320/240",
  },
  {
    id: "progressive-images",
    category: "PERFORMANCE",
    date: "Feb 09, 2026",
    title: "Progressive Images Without Layout Shift",
    summary: "Reserve the box before the bytes arrive, then reveal the full image once decoding has finished.",
    reads: "520 reads",
    time: "09:45",
    cover: "https://picsum.photos/seed/article-progressive/320/240",
  },
];

function renderMedia(row: Article) {
  return <img src={row.cover} alt="" />;
}

function renderMeta(row: Article) {
  return `${row.category} · ${row.date}`;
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
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <div className="flex flex-col gap-1">
          <h2 className="m-0 text-h3 font-strong">Articles</h2>
          <p className="m-0 text-sm font-field">Notes on design, engineering and product craft.</p>
        </div>

        <List
          aria-label="Articles"
          data={ARTICLES}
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
    </div>
  );
}
