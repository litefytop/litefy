import * as React from "react";
import { useState } from "react";
import { Popover, SegmentGroup, Switch } from "@/ui/skins";

const DENSITY_OPTIONS = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="m-0 text-sm font-label tracking-label case-label">{label}</h3>
      {children}
    </section>
  );
}

function PreferencesPanel() {
  const [density, setDensity] = useState("comfortable");
  const [lineNumbers, setLineNumbers] = useState(true);
  const [wordWrap, setWordWrap] = useState(false);

  return (
    <div className="flex flex-col gap-4 p-4">
      <Section label="Density">
        <SegmentGroup
          aria-label="Density"
          className="w-full"
          value={density}
          onValueChange={setDensity}
          options={DENSITY_OPTIONS}
        />
      </Section>
      <Section label="Editor">
        <Switch checked={lineNumbers} onCheckedChange={setLineNumbers}>
          Line numbers
        </Switch>
        <Switch checked={wordWrap} onCheckedChange={setWordWrap}>
          Word wrap
        </Switch>
      </Section>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <Popover
        alignX="start"
        trigger="Align start"
        classNames={{ content: "w-72" }}
      >
        <PreferencesPanel />
      </Popover>
      <Popover
        trigger="Align center"
        classNames={{ content: "w-72" }}
      >
        <PreferencesPanel />
      </Popover>
      <Popover
        alignX="end"
        trigger="Align end"
        classNames={{ content: "w-72" }}
      >
        <PreferencesPanel />
      </Popover>
    </div>
  );
}
