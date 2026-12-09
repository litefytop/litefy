import { Upload as UploadHeadless } from "../components/upload";
import type { UploadProps } from "../components/upload";
import { cn, mergeSlots } from "../utils/cn";


const rootClasses = "relative flex w-full min-w-0 max-w-[20rem] flex-col gap-2";

const dropzoneBaseClasses =
  "flex flex-col items-center justify-center py-8 px-6 text-center text-sm leading-5";
const dropzoneFaceClasses =
  "rounded-md border-frame border-border shadow-frame";

const dropzoneClasses = /* @__PURE__ */ cn(
  dropzoneBaseClasses,
  dropzoneFaceClasses,
  "cursor-pointer bg-background text-foreground focus-visible:focus-ring " +
  "[&:is(:hover,[data-dragging])]:bg-accent [&:is(:hover,[data-dragging])]:text-accent-foreground",
);

const dropzoneDisabledClasses = /* @__PURE__ */ cn(
  dropzoneBaseClasses,
  dropzoneFaceClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

const hiddenInputClasses =
  "absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]";
const hiddenInputDisabledClasses = /* @__PURE__ */ cn(hiddenInputClasses, "cursor-not-allowed");

const labelClasses = "text-sm leading-5 control-label";

const hintClasses = "text-xs leading-body font-field text-foreground";
const hintDisabledClasses = "text-xs leading-body font-field text-disabled-foreground";
const rejectClasses = "text-xs leading-body font-field text-destructive-independent";

export function Upload({ className, classNames, disabled, ...props }: UploadProps) {
  return (
    <UploadHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots(
        {
          dropzone: disabled ? dropzoneDisabledClasses : dropzoneClasses,
          hiddenInput: disabled ? hiddenInputDisabledClasses : hiddenInputClasses,
          label: labelClasses,
          hint: disabled ? hintDisabledClasses : hintClasses,
          reject: rejectClasses,
        },
        classNames,
      )}
    />
  );
}
