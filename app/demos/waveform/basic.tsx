"use client";

import { Waveform } from "@/ui/skins";

export default function Demo() {
    return (
        <div className="flex flex-col items-center gap-4">
            <Waveform active label="Recording" />
            <Waveform label="Idle" seed={2} />
        </div>
    );
}
