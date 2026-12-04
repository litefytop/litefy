"use client";

import { useState } from "react";
import { Select, Switch, Tabs } from "@/ui/skins";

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
  children: React.ReactNode;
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
  const [section, setSection] = useState("preferences");
  const [language, setLanguage] = useState("en-US");
  const [region, setRegion] = useState("us");
  const [emailOn, setEmailOn] = useState(true);
  const [pushOn, setPushOn] = useState(false);

  return (
    <Tabs
      value={section}
      onValueChange={setSection}
      orientation="vertical"
      variant="line"
      className="min-h-[36rem] w-full bg-background"
      classNames={{
        list: "w-44 shrink-0 px-4 py-6",
        content: "min-w-0 flex-1 px-6 py-6",
      }}
      options={[
        {
          value: "preferences",
          label: "Preferences",
          content: (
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
          ),
        },
        {
          value: "notifications",
          label: "Notifications",
          content: (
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
          ),
        },
      ]}
    />
  );
}
