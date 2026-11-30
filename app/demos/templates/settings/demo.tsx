"use client";

import { useState, type ReactNode } from "react";
import { useTheme, type ThemeMode } from "@/ui/utils";
import { Input, SegmentGroup, Select, Slider, Switch } from "@/ui/skins";

const THEME_OPTIONS = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
];

const DIGEST_OPTIONS = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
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
  const { theme, setTheme } = useTheme();
  const [name, setName] = useState("Ada Lovelace");
  const [email, setEmail] = useState("ada@acme.dev");
  const [scale, setScale] = useState(100);
  const [digest, setDigest] = useState("weekly");
  const [emailOn, setEmailOn] = useState(true);
  const [pushOn, setPushOn] = useState(false);
  const [profileOn, setProfileOn] = useState(false);

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-8">
        <h2 className="m-0 text-h3 font-strong">Settings</h2>

        <section className="flex flex-col gap-3">
          <h3 className="m-0 text-sm control-label">Profile</h3>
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
        </section>

        <section className="flex flex-col gap-1">
          <h3 className="m-0 text-sm control-label">Appearance</h3>
          <Row title="Theme" description="Light, dark, or follow the system.">
            <SegmentGroup
              aria-label="Theme"
              value={theme}
              onValueChange={(value) => setTheme(value as ThemeMode)}
              options={THEME_OPTIONS}
            />
          </Row>
          <Row title="Interface scale" description="Size of text and controls.">
            <div className="w-44">
              <Slider
                aria-label="Interface scale"
                min={80}
                max={120}
                step={10}
                value={scale}
                onChange={setScale}
              />
            </div>
          </Row>
        </section>

        <section className="flex flex-col gap-1">
          <h3 className="m-0 text-sm control-label">Notifications</h3>
          <Row title="Digest frequency" description="How often to send the summary email.">
            <div className="w-36">
              <Select
                aria-label="Digest frequency"
                value={digest}
                onValueChange={setDigest}
                options={DIGEST_OPTIONS}
              />
            </div>
          </Row>
          <Row title="Email notifications" description="Product updates and announcements.">
            <Switch aria-label="Email notifications" checked={emailOn} onCheckedChange={setEmailOn} />
          </Row>
          <Row title="Push notifications" description="Mentions, assignments and status changes.">
            <Switch aria-label="Push notifications" checked={pushOn} onCheckedChange={setPushOn} />
          </Row>
        </section>

        <section className="flex flex-col gap-1">
          <h3 className="m-0 text-sm control-label">Privacy</h3>
          <Row title="Public profile" description="Anyone with the link can view your profile.">
            <Switch aria-label="Public profile" checked={profileOn} onCheckedChange={setProfileOn} />
          </Row>
        </section>
      </main>
    </div>
  );
}
