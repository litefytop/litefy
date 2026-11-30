"use client";

import { useState } from "react";
import { Button, Dialog } from "@/ui/skins";

interface Project {
  id: number;
  name: string;
  updated: string;
}

const PROJECTS: Project[] = [
  { id: 1, name: "Marketing site", updated: "2 days ago" },
  { id: 2, name: "Mobile app", updated: "last week" },
  { id: 3, name: "Design tokens", updated: "a month ago" },
];

export default function Demo() {
  const [projects, setProjects] = useState(PROJECTS);
  const [target, setTarget] = useState<Project | null>(null);

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-6 py-8">
        <h2 className="m-0 text-h3 font-strong">Projects</h2>
        <div className="flex flex-col">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex items-center justify-between gap-4 py-3 not-last:border-b-hair not-last:border-border"
            >
              <div className="flex flex-col gap-1">
                <span className="text-sm font-strong">{project.name}</span>
                <span className="text-xs font-field">Updated {project.updated}</span>
              </div>
              <Button data-variant="text" data-danger onClick={() => setTarget(project)}>
                Delete
              </Button>
            </div>
          ))}
        </div>
      </main>

      <Dialog open={target !== null} onOpenChange={(open) => { if (!open) setTarget(null); }} title="Delete project">
        <div className="flex flex-col gap-4">
          <p className="m-0 text-sm font-field">
            This permanently removes {target?.name} and all of its data. This action
            cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button data-variant="text" onClick={() => setTarget(null)}>
              Cancel
            </Button>
            <Button
              data-danger
              onClick={() => {
                setProjects(projects.filter((project) => project.id !== target?.id));
                setTarget(null);
              }}
            >
              Delete
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
