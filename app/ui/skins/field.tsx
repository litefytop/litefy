export const fieldFloatingLabelClasses = "field-label-float";

export const fieldChromeClasses = {
  root:
    "[&>*+*]:mt-1 data-[label-layout=horizontal]:flex data-[label-layout=horizontal]:items-start " +
    "data-[label-layout=horizontal]:gap-x-3 data-[label-layout=horizontal]:[&>*+*]:mt-0",
  control: "min-w-0 flex-1 [&>*+*]:mt-1",
  label: "block ps-2 select-none text-sm control-label data-[label-layout=horizontal]:pt-2",
  required: "text-danger-independent",
  description: "block h-5 ps-2 text-sm leading-body font-field text-foreground",
  error:
    "pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden px-control-x rounded-md border-frame border-danger-independent " +
    "bg-accent text-sm leading-5 font-field text-danger-independent truncate transition-opacity duration-sm opacity-0 data-[error=true]:opacity-100",
};
