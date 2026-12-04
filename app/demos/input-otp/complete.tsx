"use client";

import { useState } from "react";
import { InputOtp } from "@/ui/skins";

const PASS_CODE = "135790";

export default function InputOtpCompleteDemo() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  return (
    <div className="flex flex-col items-center gap-3">
      <InputOtp
        length={6}
        mask
        aria-label="Pin code"
        value={value}
        invalid={status === "error"}
        onValueChange={(next) => {
          setValue(next);
          setStatus("idle");
        }}
        onComplete={(code) => {
          if (code === PASS_CODE) {
            setStatus("ok");
          } else {
            setStatus("error");
            setValue("");
          }
        }}
      />
      <p
        role="status"
        className={
          status === "ok"
            ? "text-sm text-success-foreground"
            : status === "error"
              ? "text-sm text-destructive-foreground"
              : "text-sm text-muted-foreground"
        }
      >
        {status === "ok"
          ? "PIN verified"
          : status === "error"
            ? "Wrong PIN, try again"
            : `Type the PIN (hint: ${PASS_CODE})`}
      </p>
    </div>
  );
}
