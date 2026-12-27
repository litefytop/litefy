"use client";

import * as React from "react";
import { PromptBar } from "@/ui/skins";

const MODEL_ITEMS = [
    {
        label: "Claude Sonnet 4",
        children: [
            { label: "Thinking off" },
            { label: "Standard thinking" },
            { label: "Deep thinking" },
        ],
    },
    {
        label: "Claude Opus 4",
        children: [
            { label: "Thinking off" },
            { label: "Extended thinking" },
        ],
    },
    { label: "GPT-4o" },
];

const ATTACH_ITEMS = [
    { label: "Photos & files", shortcut: "Upload from this device" },
    { label: "Web search", shortcut: "Live results" },
    { label: "Sales data", shortcut: "Revenue and churn" },
    { label: "Documents", shortcut: "Specs, notes, briefs" },
    { label: "Mail", shortcut: "Read and draft mail" },
    { label: "Calendar", shortcut: "Events and availability" },
];

const TRANSCRIPT = "Summarize this week's meeting notes into key points for the whole team";

export default function Demo() {
    const [value, setValue] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const [recording, setRecording] = React.useState(false);
    const [model, setModel] = React.useState("Claude Sonnet 4");
    const timerRef = React.useRef<number | null>(null);

    const stopTimer = React.useCallback(() => {
        if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    React.useEffect(() => stopTimer, [stopTimer]);

    const startDictation = () => {
        stopTimer();
        setValue("");
        let index = 0;
        timerRef.current = window.setInterval(() => {
            index += 1;
            setValue(TRANSCRIPT.slice(0, index));
            if (index >= TRANSCRIPT.length) stopTimer();
        }, 120);
    };

    return (
        <PromptBar
            value={value}
            onValueChange={setValue}
            loading={loading}
            placeholder="Ask me anything…"
            modelLabel={model}
            modelItems={MODEL_ITEMS}
            onModelSelect={(item) => {
                if (typeof item.label === "string") setModel(item.label);
            }}
            attachItems={ATTACH_ITEMS}
            onAttachSelect={() => undefined}
            onVoice={() => {
                setRecording(true);
                startDictation();
            }}
            onVoiceEnd={() => {
                setRecording(false);
                stopTimer();
            }}
            recording={recording}
            onSubmit={() => {
                setLoading(true);
                window.setTimeout(() => setLoading(false), 1200);
            }}
            onStop={() => setLoading(false)}
        />
    );
}
