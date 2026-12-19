import type { ComponentType } from "react";
import {
  Avatar,
  Badge,
  Button,
  Callout,
  Checkbox,
  Command,
  Drawer,
  DropdownMenu,
  Image,
  Input,
  ListBox,
  Menu,
  NumberField,
  NumberStepper,
  Popover,
  Radio,
  SegmentGroup,
  Select,
  Sidebar,
  Slider,
  Switch,
  Tabs,
  Toaster,
  Toc,
  Tree,
  buttonVariants,
  cn,
} from "@/ui/skins";
import type { HighlightedCode } from "@/lib/highlight-code";
import { buildDemoTable } from "@/lib/demo-table";

const demoModules = import.meta.glob<{ default: ComponentType }>("/app/demos/**/*.tsx");
const demoCodes = import.meta.glob<HighlightedCode>("/app/demos/**/*.tsx", {
  query: "?highlight&import",
  import: "default",
});

const demos = buildDemoTable(demoModules, demoCodes);

export const siteSkin = {
  Avatar,
  Badge,
  Button,
  Callout,
  Checkbox,
  Command,
  Drawer,
  DropdownMenu,
  Image,
  Input,
  ListBox,
  Menu,
  NumberField,
  NumberStepper,
  Popover,
  Radio,
  SegmentGroup,
  Select,
  Sidebar,
  Slider,
  Switch,
  Tabs,
  Toaster,
  Toc,
  Tree,
  buttonVariants,
  cn,
  demoModules,
  demos,
};
