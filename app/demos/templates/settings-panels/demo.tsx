"use client";

import { useState, type ReactNode } from "react";
import { Input, Select, Switch, buttonVariants, cn } from "@/ui/skins";

const SECTIONS = [
  { id: "personal", label: "Personal info" },
  { id: "preferences", label: "Preferences" },
  { id: "notifications", label: "Notifications" },
];

const LANGUAGE_OPTIONS = [
  { label: "English (US)", value: "en-US" },
  { label: "English (UK)", value: "en-GB" },
  { label: "Deutsch", value: "de" },
];

const REGION_OPTIONS = [
  { label: "United States", value: "us" },
  { label: "Germany", value: "de" },
  { label: "Japan", value: "jp" },
];

function Row({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 not-last:border-b-hair not-last:border-border">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-strong">{title}</span>
        <span className="text-sm font-field">{description}</span>
      </div>
      {children}
    </div>
  );
}

export default function Demo() {
  const [section, setSection] = useState("personal");
  const [name, setName] = useState("Ada Lovelace");
  const [email, setEmail] = useState("ada@acme.dev");
  const [language, setLanguage] = useState("en-US");
  const [region, setRegion] = useState("us");
  const [emailOn, setEmailOn] = useState(true);
  const [pushOn, setPushOn] = useState(false);

  return (
    <div className="flex min-h-[36rem] w-full bg-background">
      <aside className="w-44 shrink-0 border-r-hair border-border px-4 py-6">
        <h2 className="m-0 text-sm control-label">Account settings</h2>
        <nav className="mt-3 flex flex-col items-stretch gap-1" aria-label="Settings sections">
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              aria-current={item.id === section ? "true" : undefined}
              className={cn(
                buttonVariants.text,
                "justify-start",
                item.id === section && "bg-hover font-strong",
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="mx-auto min-w-0 flex-1 px-6 py-6">
        {section === "personal" && (
          <>
            <h3 className="m-0 text-h3 font-strong">Personal info</h3>
            <div className="mt-4 flex flex-col gap-3">
              <Input
                label="Full name"
                labelLayout="horizontal"
                name="fullName"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <Input
                label="Email address"
                labelLayout="horizontal"
                name="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </>
        )}
        {section === "preferences" && (
          <>
            <h3 className="m-0 text-h3 font-strong">Preferences</h3>
            <div className="mt-2 flex flex-col">
              <Row title="Language" description="Interface language for your account.">
                <div className="w-40">
                  <Select
                    aria-label="Language"
                    value={language}
                    onValueChange={setLanguage}
                    options={LANGUAGE_OPTIONS}
                  />
                </div>
              </Row>
              <Row title="Region" description="Formats for dates, numbers and currency.">
                <div className="w-40">
                  <Select
                    aria-label="Region"
                    value={region}
                    onValueChange={setRegion}
                    options={REGION_OPTIONS}
                  />
                </div>
              </Row>
            </div>
          </>
        )}
        {section === "notifications" && (
          <>
            <h3 className="m-0 text-h3 font-strong">Notifications</h3>
            <div className="mt-2 flex flex-col">
              <Row title="Email notifications" description="Product updates and announcements.">
                <Switch aria-label="Email notifications" checked={emailOn} onCheckedChange={setEmailOn} />
              </Row>
              <Row title="Push notifications" description="Mentions, assignments and status changes.">
                <Switch aria-label="Push notifications" checked={pushOn} onCheckedChange={setPushOn} />
              </Row>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
