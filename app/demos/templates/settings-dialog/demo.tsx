"use client";

import { useState, type ReactNode } from "react";
import { SegmentGroup, Select, Switch, Tabs } from "@/ui/skins";
import { useMotionPreference, useTheme } from "@/ui/utils";
import type { MotionMode, ThemeMode } from "@/ui/utils";
import {
  ArrowUpDown,
  Bell,
  Brain,
  Globe,
  Heart,
  Keyboard,
  Letters,
  Mail,
  Monitor,
  PanelLeft,
  Plus,
  Search,
  Settings,
  Sparkles,
  Sun,
  Users,
  X,
} from "@/components/icons";

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const MOTION_OPTIONS: { value: MotionMode; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "full", label: "On" },
  { value: "reduce", label: "Off" },
];

const SEND_KEY_OPTIONS = [
  { value: "ctrl-enter", label: "Ctrl + Enter" },
  { value: "enter", label: "Enter" },
];

const LANGUAGE_OPTIONS = [
  { label: "English (US)", value: "en-US" },
  { label: "中文", value: "zh" },
  { label: "日本語", value: "ja" },
];

const STYLE_OPTIONS = [
  { label: "Balanced", value: "balanced" },
  { label: "Concise", value: "concise" },
  { label: "Detailed", value: "detailed" },
];

const QUEUE_OPTIONS = [
  { label: "Queue", value: "queue" },
  { label: "Replace", value: "replace" },
];

const FONT_OPTIONS = [
  { label: "Small", value: "sm" },
  { label: "Default", value: "md" },
  { label: "Large", value: "lg" },
];

const SECTION_TITLES: Record<string, string> = {
  general: "General",
  chat: "Chat",
  notifications: "Notifications",
  shortcuts: "Shortcuts",
};

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h4 className="m-0 text-xs typo-secondary">{label}</h4>
      <div className="flex flex-col rounded-md border-hair border-border py-1">{children}</div>
    </section>
  );
}

function Row({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-3 py-2.5 not-last:border-b-hair not-last:border-border">
      <span className="flex min-w-0 items-center gap-2.5 text-sm">
        <span aria-hidden="true" className="typo-secondary">
          {icon}
        </span>
        {title}
      </span>
      {children}
    </div>
  );
}

function RailLabel({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <span className="flex items-center gap-2">
      {icon}
      {text}
    </span>
  );
}

export default function Demo() {
  const { theme, setTheme } = useTheme();
  const motion = useMotionPreference();
  const [section, setSection] = useState("general");
  const [language, setLanguage] = useState("en-US");
  const [style, setStyle] = useState("balanced");
  const [sendKey, setSendKey] = useState("ctrl-enter");
  const [queue, setQueue] = useState("queue");
  const [font, setFont] = useState("md");
  const [videos, setVideos] = useState(true);
  const [emoji, setEmoji] = useState(false);
  const [desktop, setDesktop] = useState(true);
  const [digest, setDigest] = useState(false);
  const [mentions, setMentions] = useState(true);

  return (
    <div className="relative flex min-h-[36rem] w-full flex-col overflow-hidden bg-background">
      {/* 占位应用页：衬托弹窗与页面的层叠关系 */}
      <div aria-hidden="true" className="flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-between bg-muted px-4">
          <div className="h-5 w-32 rounded-sm bg-background" />
          <span className="flex size-8 items-center justify-center rounded-pill border-frame border-border bg-background text-foreground">
            <Settings className="size-4" />
          </span>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="h-6 w-48 rounded-md bg-muted" />
          <div className="h-6 w-80 max-w-full rounded-md bg-muted" />
          <div className="h-6 w-64 rounded-md bg-muted" />
        </div>
      </div>

      {/* 遮罩与弹窗打开态为静态组合，与 appearance 系面板 demo 同律 */}
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.6)]" />
      <div className="absolute inset-0 grid place-items-center p-4">
        <section
          aria-label="Settings"
          className="w-[50rem] max-w-full overflow-hidden rounded-xl border-frame border-border bg-popover text-popover-fg shadow-elevated"
        >
          <div className="relative flex items-center justify-center border-b-hair border-border px-4 py-3">
            <span className="text-h3 font-strong">{SECTION_TITLES[section]}</span>
            <span aria-hidden="true" className="absolute end-4 typo-secondary">
              <X className="size-4" />
            </span>
          </div>
          <Tabs
            value={section}
            onValueChange={setSection}
            orientation="vertical"
            variant="button"
            className="min-h-[28rem] w-full"
            classNames={{
              list: "w-44 shrink-0 px-3 py-4",
              content: "min-w-0 flex-1 overflow-y-auto px-6 py-5",
            }}
            options={[
              {
                value: "general",
                label: (
                  <RailLabel
                    icon={<Settings className="size-4" aria-hidden />}
                    text="General"
                  />
                ),
                content: (
                  <div className="flex flex-col gap-5">
                    <Group label="Preferences">
                      <Row icon={<Globe className="size-4" />} title="Language">
                        <div className="w-40 shrink-0">
                          <Select
                            aria-label="Language"
                            value={language}
                            onValueChange={setLanguage}
                            options={LANGUAGE_OPTIONS}
                          />
                        </div>
                      </Row>
                      <Row icon={<Sun className="size-4" />} title="Theme">
                        <SegmentGroup
                          aria-label="Theme"
                          className="min-w-0"
                          value={theme}
                          onValueChange={(value) => setTheme(value as ThemeMode)}
                          options={THEME_OPTIONS}
                        />
                      </Row>
                      <Row icon={<Sparkles className="size-4" />} title="Motion">
                        <SegmentGroup
                          aria-label="Motion"
                          className="min-w-0"
                          value={motion.mode}
                          onValueChange={(value) => motion.setMode(value as MotionMode)}
                          options={MOTION_OPTIONS}
                        />
                      </Row>
                    </Group>
                    <Group label="Answers">
                      <Row icon={<Brain className="size-4" />} title="Answer style">
                        <div className="w-40 shrink-0">
                          <Select
                            aria-label="Answer style"
                            value={style}
                            onValueChange={setStyle}
                            options={STYLE_OPTIONS}
                          />
                        </div>
                      </Row>
                      <Row icon={<Monitor className="size-4" />} title="Related videos in answers">
                        <Switch
                          aria-label="Related videos in answers"
                          checked={videos}
                          onCheckedChange={setVideos}
                        />
                      </Row>
                    </Group>
                  </div>
                ),
              },
              {
                value: "chat",
                label: <RailLabel icon={<Sparkles className="size-4" aria-hidden />} text="Chat" />,
                content: (
                  <div className="flex flex-col gap-5">
                    <Group label="Sending">
                      <Row icon={<Keyboard className="size-4" />} title="Send key">
                        <SegmentGroup
                          aria-label="Send key"
                          className="min-w-0"
                          value={sendKey}
                          onValueChange={setSendKey}
                          options={SEND_KEY_OPTIONS}
                        />
                      </Row>
                      <Row icon={<ArrowUpDown className="size-4" />} title="Queue follow-up messages">
                        <div className="w-40 shrink-0">
                          <Select
                            aria-label="Queue follow-up messages"
                            value={queue}
                            onValueChange={setQueue}
                            options={QUEUE_OPTIONS}
                          />
                        </div>
                      </Row>
                    </Group>
                    <Group label="Messages">
                      <Row icon={<Heart className="size-4" />} title="Emoji in replies">
                        <Switch
                          aria-label="Emoji in replies"
                          checked={emoji}
                          onCheckedChange={setEmoji}
                        />
                      </Row>
                      <Row icon={<Letters className="size-4" />} title="Reply font size">
                        <div className="w-40 shrink-0">
                          <Select
                            aria-label="Reply font size"
                            value={font}
                            onValueChange={setFont}
                            options={FONT_OPTIONS}
                          />
                        </div>
                      </Row>
                    </Group>
                  </div>
                ),
              },
              {
                value: "notifications",
                label: (
                  <RailLabel icon={<Bell className="size-4" aria-hidden />} text="Notifications" />
                ),
                content: (
                  <div className="flex flex-col gap-5">
                    <Group label="Alerts">
                      <Row icon={<Bell className="size-4" />} title="Desktop notifications">
                        <Switch
                          aria-label="Desktop notifications"
                          checked={desktop}
                          onCheckedChange={setDesktop}
                        />
                      </Row>
                      <Row icon={<Mail className="size-4" />} title="Weekly digest">
                        <Switch
                          aria-label="Weekly digest"
                          checked={digest}
                          onCheckedChange={setDigest}
                        />
                      </Row>
                      <Row icon={<Users className="size-4" />} title="Mention alerts">
                        <Switch
                          aria-label="Mention alerts"
                          checked={mentions}
                          onCheckedChange={setMentions}
                        />
                      </Row>
                    </Group>
                  </div>
                ),
              },
              {
                value: "shortcuts",
                label: (
                  <RailLabel icon={<Keyboard className="size-4" aria-hidden />} text="Shortcuts" />
                ),
                content: (
                  <div className="flex flex-col gap-5">
                    <Group label="Chat">
                      <Row icon={<Plus className="size-4" />} title="New chat">
                        <kbd className="kbd">Ctrl N</kbd>
                      </Row>
                      <Row icon={<Search className="size-4" />} title="Search chats">
                        <kbd className="kbd">Ctrl K</kbd>
                      </Row>
                      <Row icon={<PanelLeft className="size-4" />} title="Toggle sidebar">
                        <kbd className="kbd">Ctrl B</kbd>
                      </Row>
                    </Group>
                    <Group label="General">
                      <Row icon={<Settings className="size-4" />} title="Open settings">
                        <kbd className="kbd">Ctrl ,</kbd>
                      </Row>
                    </Group>
                  </div>
                ),
              },
            ]}
          />
        </section>
      </div>
    </div>
  );
}
