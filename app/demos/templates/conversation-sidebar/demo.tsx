"use client";

import { useState } from "react";
import { Button, Chat, ConversationItem, Sidebar, cn, type ChatMessage } from "@/ui/skins";
import { ChevronsLeftIcon } from "@/ui/icons/icon-chevrons-left";
import { ChevronsRightIcon } from "@/ui/icons/icon-chevrons-right";
import { MoreHorizontalIcon } from "@/ui/icons/icon-more-horizontal";
import { PlusIcon } from "@/ui/icons/icon-plus";
import { SparkleIcon } from "@/ui/icons/icon-sparkle";

interface Conversation {
  id: string;
  title: string;
  time: string;
  description: string;
}

const GROUPS: { label: string; items: Conversation[] }[] = [
  {
    label: "Today",
    items: [
      {
        id: "launch-narrative",
        title: "Q4 launch narrative",
        time: "09:42",
        description: "Outline the announcement post and the three hero claims.",
      },
      {
        id: "pricing-rewrite",
        title: "Pricing page rewrite",
        time: "08:15",
        description: "Simplify plan names and lead with the team tier.",
      },
    ],
  },
  {
    label: "Yesterday",
    items: [
      {
        id: "onboarding",
        title: "Onboarding checklist",
        time: "16:20",
        description: "Draft the welcome email and first-run tour copy.",
      },
      {
        id: "rate-limits",
        title: "API rate limits",
        time: "11:05",
        description: "Explain burst and sustained quotas with concrete examples.",
      },
    ],
  },
  {
    label: "Previous 7 days",
    items: [
      {
        id: "release-notes",
        title: "Release notes for 0.18",
        time: "Jul 12",
        description: "Summarize the prompt bar, waveform and date time picker.",
      },
    ],
  },
];

const ALL_CONVERSATIONS = GROUPS.flatMap((group) => group.items);

const ROLE_CONFIG = {
  user: { name: "You" },
  assistant: { name: "Atlas" },
};

function chatsFor(item: Conversation): ChatMessage[] {
  return [
    {
      id: `user-${item.id}`,
      role: "user",
      content: `Help me shape “${item.title}”.`,
      status: "completed",
      time: item.time,
    },
    {
      id: `assistant-${item.id}`,
      role: "assistant",
      content: `${item.description} Here is a first pass you can edit — tell me which section to tighten next.`,
      status: "completed",
      time: item.time,
    },
  ];
}

export default function Demo() {
  const [open, setOpen] = useState(true);
  const [current, setCurrent] = useState(ALL_CONVERSATIONS[0].id);
  const active = ALL_CONVERSATIONS.find((item) => item.id === current) ?? ALL_CONVERSATIONS[0];
  const toggleLabel = open ? "Hide conversations" : "Show conversations";

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background md:flex-row">
      <div
        className={cn(
          "w-full shrink-0 flex-col border-b-hair border-border md:w-72 md:border-b-0 md:border-e-hair",
          open ? "flex" : "hidden",
        )}
      >
        <Sidebar open={open} className="w-full bg-muted text-muted-fg">
          <div className="flex items-center gap-2 px-3 py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-fg">
              <SparkleIcon className="size-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm font-strong text-foreground">
              Atlas
            </span>
            <span className="chip shrink-0 bg-background text-foreground">Team</span>
          </div>

          <div className="px-3 pb-3">
            <Button
              data-variant="outline"
              className="w-full"
              icon={<PlusIcon className="size-4" aria-hidden />}
              onClick={() => setOpen(true)}
            >
              New chat
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto px-2 pb-3">
            {GROUPS.map((group) => (
              <section key={group.label} className="flex flex-col gap-1 py-2">
                <h3 className="m-0 px-2 text-xs font-label tracking-label case-label typo-secondary">{group.label}</h3>
                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <ConversationItem
                      key={item.id}
                      title={item.title}
                      time={item.time}
                      description={item.description}
                      current={item.id === current}
                      onSelect={() => setCurrent(item.id)}
                      action={
                        <Button
                          data-variant="text"
                          aria-label={`More actions for ${item.title}`}
                          icon={<MoreHorizontalIcon aria-hidden />}
                        />
                      }
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Sidebar>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b-hair border-border px-4 py-2">
          <Button
            type="button"
            data-variant="text"
            aria-label={toggleLabel}
            title={toggleLabel}
            onClick={() => setOpen((value) => !value)}
            icon={
              open ? (
                <ChevronsLeftIcon className="size-4" aria-hidden />
              ) : (
                <ChevronsRightIcon className="size-4" aria-hidden />
              )
            }
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <h2 className="m-0 truncate text-sm font-strong">{active.title}</h2>
            <p className="m-0 truncate text-xs typo-secondary">Atlas Assistant · {active.time}</p>
          </div>
          <span className="chip shrink-0 bg-muted text-muted-fg">Draft</span>
        </header>

        <div className="flex min-w-0 flex-1 flex-col px-6 py-6">
          <Chat
            chats={chatsFor(active)}
            roleConfig={ROLE_CONFIG}
            align="leftRight"
            mode="bubble"
          />
        </div>
      </div>
    </div>
  );
}