import { createFilledIcon, createIcon } from "../ui/icons/icon-base";
import { ArrowLeftIcon } from "../ui/icons/icon-arrow-left";
import { ArrowRightIcon } from "../ui/icons/icon-arrow-right";
import { ArrowUpDownIcon } from "../ui/icons/icon-arrow-up-down";
import { CalendarIcon } from "../ui/icons/icon-calendar";
import { CheckIcon } from "../ui/icons/icon-check";
import { ChevronDownIcon } from "../ui/icons/icon-chevron-down";
import { ChevronLeftIcon } from "../ui/icons/icon-chevron-left";
import { ChevronRightIcon } from "../ui/icons/icon-chevron-right";
import { ChevronUpIcon } from "../ui/icons/icon-chevron-up";
import { ChevronsLeftIcon } from "../ui/icons/icon-chevrons-left";
import { ChevronsRightIcon } from "../ui/icons/icon-chevrons-right";
import { CircleCheckIcon } from "../ui/icons/icon-circle-check";
import { Loader2Icon } from "../ui/icons/icon-loader2";
import { MinusIcon } from "../ui/icons/icon-minus";
import { PlusIcon } from "../ui/icons/icon-plus";
import { SearchIcon } from "../ui/icons/icon-search";
import { TriangleAlertIcon } from "../ui/icons/icon-triangle-alert";
import { XIcon } from "../ui/icons/icon-x";

/* 站点字形面：ui 字形以 <Name>Icon 导出，此处转成站点沿用的短名再导出，
   站点业务只认这份名字表，不直接引用 ui 字形名。逐文件导入，不走任何桶。 */
export {
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  ArrowUpDownIcon as ArrowUpDown,
  CalendarIcon as Calendar,
  CheckIcon as Check,
  ChevronDownIcon as ChevronDown,
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
  ChevronUpIcon as ChevronUp,
  ChevronsLeftIcon as ChevronsLeft,
  ChevronsRightIcon as ChevronsRight,
  CircleCheckIcon as CircleCheck,
  Loader2Icon as Loader2,
  MinusIcon as Minus,
  PlusIcon as Plus,
  SearchIcon as Search,
  TriangleAlertIcon as TriangleAlert,
  XIcon as X,
};

export const Settings = createIcon("Settings", [ [ "path", {  d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915", key: "1i5ecw"  } ], ["circle", {  cx: "12", cy: "12", r: "3", key: "1v7zrd"  }] ]);
export const Sparkles = createIcon("Sparkles", [ [ "path", {  d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z", key: "1s2grr"  } ], ["path", {  d: "M20 2v4", key: "1rf3ol"  }], ["path", {  d: "M22 4h-4", key: "gwowj6"  }], ["circle", {  cx: "4", cy: "20", r: "2", key: "6kqj1y"  }] ]);
export const Copy = createIcon("Copy", [ ["rect", {  width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea"  }], ["path", {  d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf"  }] ]);
export const Moon = createIcon("Moon", [ [ "path", {  d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401", key: "kfwtm"  } ] ]);
export const Download = createIcon("Download", [ ["path", {  d: "M12 15V3", key: "m9g1x1"  }], ["path", {  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h"  }], ["path", {  d: "m7 10 5 5 5-5", key: "brsn70"  }] ]);
export const Users = createIcon("Users", [ ["path", {  d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq"  }], ["path", {  d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j"  }], ["path", {  d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd"  }], ["circle", {  cx: "9", cy: "7", r: "4", key: "nufk8"  }] ]);
export const FileText = createIcon("FileText", [ [ "path", {  d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", key: "1oefj6"  } ], ["path", {  d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz"  }], ["path", {  d: "M10 9H8", key: "b1mrlr"  }], ["path", {  d: "M16 13H8", key: "t4e002"  }], ["path", {  d: "M16 17H8", key: "z1uh3a"  }] ]);
export const Bell = createIcon("Bell", [ ["path", {  d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9"  }], [ "path", {  d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", key: "11g9vi"  } ] ]);
export const ArrowUpRight = createIcon("ArrowUpRight", [ ["path", {  d: "M7 7h10v10", key: "1tivn9"  }], ["path", {  d: "M7 17 17 7", key: "1vkiza"  }] ]);
export const SwatchBook = createIcon("SwatchBook", [ ["path", {  d: "M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z", key: "1ldrpk"  }], ["path", {  d: "M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7", key: "11i5po"  }], ["path", {  d: "M 7 17h.01", key: "1euzgo"  }], [ "path", {  d: "m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8", key: "o2gii7"  } ] ]);
export const Keyboard = createIcon("Keyboard", [ ["path", {  d: "M10 8h.01", key: "1r9ogq"  }], ["path", {  d: "M12 12h.01", key: "1mp3jc"  }], ["path", {  d: "M14 8h.01", key: "1primd"  }], ["path", {  d: "M16 12h.01", key: "1l6xoz"  }], ["path", {  d: "M18 8h.01", key: "emo2bl"  }], ["path", {  d: "M6 8h.01", key: "x9i8wu"  }], ["path", {  d: "M7 16h10", key: "wp8him"  }], ["path", {  d: "M8 12h.01", key: "czm47f"  }], ["rect", {  width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1"  }] ]);
export const CreditCard = createIcon("CreditCard", [ ["rect", {  width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z"  }], ["line", {  x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo"  }] ]);
export const FolderPlus = createIcon("FolderPlus", [ ["path", {  d: "M12 10v6", key: "1bos4e"  }], ["path", {  d: "M9 13h6", key: "1uhe8q"  }], [ "path", {  d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", key: "1kt360"  } ] ]);
export const FilePlus = createIcon("FilePlus", [ [ "path", {  d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", key: "1oefj6"  } ], ["path", {  d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz"  }], ["path", {  d: "M9 15h6", key: "cctwl0"  }], ["path", {  d: "M12 18v-6", key: "17g6i2"  }] ]);
export const Flag = createIcon("Flag", [ [ "path", {  d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528", key: "1jaruq"  } ] ]);
export const Mail = createIcon("Mail", [ ["path", {  d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q"  }], ["rect", {  x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao"  }] ]);
export const Star = createIcon("Star", [ [ "path", {  d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z", key: "r04s7s"  } ] ]);
export const Sun = createIcon("Sun", [ ["circle", {  cx: "12", cy: "12", r: "4", key: "4exip2"  }], ["path", {  d: "M12 2v2", key: "tus03m"  }], ["path", {  d: "M12 20v2", key: "1lh1kg"  }], ["path", {  d: "m4.93 4.93 1.41 1.41", key: "149t6j"  }], ["path", {  d: "m17.66 17.66 1.41 1.41", key: "ptbguv"  }], ["path", {  d: "M2 12h2", key: "1t8f8n"  }], ["path", {  d: "M20 12h2", key: "1q8mjw"  }], ["path", {  d: "m6.34 17.66-1.41 1.41", key: "1m8zz5"  }], ["path", {  d: "m19.07 4.93-1.41 1.41", key: "1shlcs"  }] ]);
export const Phone = createIcon("Phone", [ [ "path", {  d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384", key: "9njp5v"  } ] ]);
export const Underline = createIcon("Underline", [ ["path", {  d: "M6 4v6a6 6 0 0 0 12 0V4", key: "9kb039"  }], ["line", {  x1: "4", x2: "20", y1: "20", y2: "20", key: "nun2al"  }] ]);
export const Globe = createIcon("Globe", [ ["circle", {  cx: "12", cy: "12", r: "10", key: "1mglay"  }], ["path", {  d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl"  }], ["path", {  d: "M2 12h20", key: "9i4pu4"  }] ]);
export const Package = createIcon("Package", [ [ "path", {  d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", key: "1a0edw"  } ], ["path", {  d: "M12 22V12", key: "d0xqtd"  }], ["polyline", {  points: "3.29 7 12 12 20.71 7", key: "ousv84"  }], ["path", {  d: "m7.5 4.27 9 5.15", key: "1c824w"  }] ]);
export const ShoppingCart = createIcon("ShoppingCart", [ [ "path", {  d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18", key: "uebgi3"  } ], [ "path", {  d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25", key: "1j7c9p"  } ], ["circle", {  cx: "18", cy: "20", r: "2", key: "t9985n"  }], ["circle", {  cx: "8", cy: "20", r: "2", key: "ckkr5m"  }] ]);
export const LogOut = createIcon("LogOut", [ ["path", {  d: "m16 17 5-5-5-5", key: "1bji2h"  }], ["path", {  d: "M21 12H9", key: "dn1m92"  }], ["path", {  d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs"  }] ]);
export const MoreVertical = createIcon("MoreVertical", [ ["circle", {  cx: "12", cy: "5", r: "1", key: "1opciu"  }], ["circle", {  cx: "12", cy: "12", r: "1", key: "1e8n8v"  }], ["circle", {  cx: "12", cy: "19", r: "1", key: "1lyd6f"  }] ]);
export const Heart = createIcon("Heart", [ [ "path", {  d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5", key: "mvr1a0"  } ] ]);
export const House = createIcon("House", [ ["path", {  d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5"  }], [ "path", {  d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", key: "r6nss1"  } ] ]);
export const UserRound = createIcon("UserRound", [ ["circle", {  cx: "12", cy: "8", r: "5", key: "1hypcn"  }], ["path", {  d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh"  }] ]);
export const Bold = createIcon("Bold", [ [ "path", {  d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8", key: "mg9rjx"  } ] ]);
export const Folder = createIcon("Folder", [ [ "path", {  d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", key: "1kt360"  } ] ]);
export const Brain = createIcon("Brain", [ ["path", {  d: "M12 18V5", key: "adv99a"  }], ["path", {  d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1"  }], ["path", {  d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o"  }], ["path", {  d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7"  }], ["path", {  d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie"  }], ["path", {  d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517", key: "1gq6am"  }], ["path", {  d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md"  }], ["path", {  d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3"  }] ]);
export const Italic = createIcon("Italic", [ ["line", {  x1: "19", x2: "10", y1: "4", y2: "4", key: "15jd3p"  }], ["line", {  x1: "14", x2: "5", y1: "20", y2: "20", key: "bu0au3"  }], ["line", {  x1: "15", x2: "9", y1: "4", y2: "20", key: "uljnxc"  }] ]);
export const Printer = createIcon("Printer", [ [ "path", {  d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2", key: "143wyd"  } ], ["path", {  d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7"  }], ["rect", {  x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg"  }] ]);
export const PanelLeft = createIcon("PanelLeft", [ ["rect", {  width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7"  }], ["path", {  d: "M9 3v18", key: "fh3hqa"  }] ]);
export const SearchX = createIcon("SearchX", [ ["path", {  d: "m13.5 8.5-5 5", key: "1cs55j"  }], ["path", {  d: "m8.5 8.5 5 5", key: "a8mexj"  }], ["circle", {  cx: "11", cy: "11", r: "8", key: "4ej97u"  }], ["path", {  d: "m21 21-4.3-4.3", key: "1qie3q"  }] ]);
export const Languages = createIcon("Languages", [ ["path", {  d: "m5 8l6 6m-7 0l6-6l2-3M2 5h12M7 2h1m14 20l-5-10l-5 10m2-4h6", key: "languages"  }] ]);
export const Letters = createIcon("Letters", [ ["path", {  d: "M15 8H9m12 7.354a4 4 0 1 0 0 5.292M3 18h4a2 2 0 0 1 0 4H3.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H6a2 2 0 0 1 0 4m2-8l3.453-7.648a.6.6 0 0 1 1.094 0L16 10", key: "letters"  }] ]);
export const Palette = createIcon("Palette", [ ["path", {  d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z", key: "e79jfc"  }], ["circle", {  cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w"  }], ["circle", {  cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f"  }], ["circle", {  cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx"  }], ["circle", {  cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn"  }] ]);
export const PenLine = createIcon("PenLine", [ ["path", {  d: "M12 20h9", key: "t2yz0"  }], ["path", {  d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.892.518l-2.999.58a1 1 0 0 1-1.052-1.052l.58-2.999a2 2 0 0 1 .518-.892z", key: "11hlpn"  }]]);

export const Terminal = createIcon("Terminal", [ ["path", { d: "m4 17 6-6-6-6", key: "terminal-1" }], ["path", { d: "M12 19h8", key: "terminal-2" }]]);

export const Monitor = createIcon("Monitor", [ ["rect", {  width: "20", height: "14", x: "2", y: "3", rx: "2", key: "monitor-1"  }], ["path", {  d: "M8 21h8", key: "monitor-2"  }], ["path", {  d: "M12 17v4", key: "monitor-3"  }] ]);

export const Github = createFilledIcon("Github", "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.44 0 1.77-.015 3.195-.015 3.63 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12");

export const FolderOpen = createIcon("FolderOpen", [ ["path", {  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2", key: "folder-open"  }] ]);
export const FileCode = createIcon("FileCode", [ ["path", {  d: "M14 2v4a2 2 0 0 0 2 2h4", key: "file-code-1"  }], ["path", {  d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", key: "file-code-2"  }], ["path", {  d: "m10 12.5-2 2.5 2 2.5", key: "file-code-3"  }], ["path", {  d: "m14 12.5 2 2.5-2 2.5", key: "file-code-4"  }] ]);
export const Hash = createIcon("Hash", [ ["line", {  x1: "4", x2: "20", y1: "9", y2: "9", key: "hash-1"  }], ["line", {  x1: "4", x2: "20", y1: "15", y2: "15", key: "hash-2"  }], ["line", {  x1: "10", x2: "8", y1: "3", y2: "21", key: "hash-3"  }], ["line", {  x1: "16", x2: "14", y1: "3", y2: "21", key: "hash-4"  }] ]);
