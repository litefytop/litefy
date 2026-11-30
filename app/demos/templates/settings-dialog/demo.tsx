"use client";

import { useState, type ReactNode } from "react";
import { Button, Dialog, Input, Select, Switch, buttonVariants, cn } from "@/ui/skins";

const SECTIONS = [
  { id: "profile", label: "Profile" },
  { id: "notifications", label: "Notifications" },
  { id: "region", label: "Region" },
];

const LANGUAGE_OPTIONS = [
  { label: "English (US)", value: "en-US" },
  { label: "English (UK)", value: "en-GB" },
  { label: "Deutsch", value: "de" },
];

const TIMEZONE_OPTIONS = [
  { label: "Pacific/Auckland", value: "pacific-auckland" },
  { label: "Europe/Berlin", value: "europe-berlin" },
  { label: "Asia/Shanghai", value: "asia-shanghai" },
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
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("profile");
  const [name, setName] = useState("Ada Lovelace");
  const [email, setEmail] = useState("ada@acme.dev");
  const [language, setLanguage] = useState("en-US");
  const [timezone, setTimezone] = useState("asia-shanghai");
  const [emailOn, setEmailOn] = useState(true);
  const [pushOn, setPushOn] = useState(false);
  const [digest, setDigest] = useState("weekly");

  const digestOptions = [
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
  ];

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-end px-6">
        <Button data-variant="text" onClick={() => setOpen(true)}>
          Settings
        </Button>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 pb-8">
        <h2 className="m-0 text-h3 font-strong">Account</h2>
        <div className="flex flex-col">
          <Row title="Display name" description="Shown on your profile and in comments.">
            <span className="text-sm font-field">{name}</span>
          </Row>
          <Row title="Email" description="Used for sign-in and notifications.">
            <span className="text-sm font-field">{email}</span>
          </Row>
          <Row title="Language" description="Interface language for your account.">
            <span className="text-sm font-field">
              {LANGUAGE_OPTIONS.find((option) => option.value === language)?.label}
            </span>
          </Row>
        </div>
      </main>

      <Dialog
        open={open}
        aria-label="Settings"
        title="Settings"
        classNames={{ content: "max-w-[44rem]" }}
        onOpenChange={(next) => {
          if (!next) setOpen(false);
        }}
      >
        <div className="flex min-h-[22rem] gap-6">
          <nav className="flex w-36 shrink-0 flex-col items-stretch gap-1" aria-label="Settings sections">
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

          <div className="min-w-0 flex-1">
            {section === "profile" && (
              <div className="flex flex-col gap-3">
                <Input
                  label="Display name"
                  labelLayout="horizontal"
                  name="displayName"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <Input
                  label="Email"
                  labelLayout="horizontal"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            )}
            {section === "notifications" && (
              <div className="flex flex-col">
                <Row title="Digest frequency" description="How often to send the summary email.">
                  <div className="w-36">
                    <Select
                      aria-label="Digest frequency"
                      value={digest}
                      onValueChange={setDigest}
                      options={digestOptions}
                    />
                  </div>
                </Row>
                <Row title="Email notifications" description="Product updates and announcements.">
                  <Switch aria-label="Email notifications" checked={emailOn} onCheckedChange={setEmailOn} />
                </Row>
                <Row title="Push notifications" description="Mentions, assignments and status changes.">
                  <Switch aria-label="Push notifications" checked={pushOn} onCheckedChange={setPushOn} />
                </Row>
              </div>
            )}
            {section === "region" && (
              <div className="flex flex-col gap-3">
                <Select
                  label="Language"
                  value={language}
                  onValueChange={setLanguage}
                  options={LANGUAGE_OPTIONS}
                />
                <Select
                  label="Timezone"
                  value={timezone}
                  onValueChange={setTimezone}
                  options={TIMEZONE_OPTIONS}
                />
              </div>
            )}
          </div>
        </div>
      </Dialog>
    </div>
  );
}
