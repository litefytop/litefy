"use client";
import { Button, Toaster } from "@/ui/skins";

function deploy(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Deployed to production");
    }, 2000);
  });
}

export default function Demo() {
  return (
    <div className="flex flex-col gap-3 items-center">
      <Toaster />
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          data-variant="outline"
          onClick={() => Toaster.success({ content: "Changes saved" })}
        >
          Success
        </Button>
        <Button
          data-variant="outline"
          onClick={() => Toaster.error({ content: "Upload failed: file exceeds the 10 MB limit" })}
        >
          Error
        </Button>
        <Button
          data-variant="outline"
          onClick={() => Toaster.warning({ content: "Storage almost full" })}
        >
          Warning
        </Button>
        <Button
          data-variant="outline"
          onClick={() => Toaster.info({ content: "New version available" })}
        >
          Info
        </Button>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          data-variant="outline"
          onClick={() => Toaster.info({ content: "New version available", closable: true })}
        >
          Closable
        </Button>
        <Button
          data-variant="outline"
          onClick={() =>
            Toaster.warning({
              content:
                "Webhook delivery failed: https://hooks.example.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX",
            })
          }
        >
          Long token
        </Button>
        <Button
          data-variant="outline"
          onClick={() =>
            Toaster.promise(deploy, {
              loading: "Deploying...",
              success: (message) => message,
              error: () => "Deployment failed, please retry.",
            })
          }
        >
          Promise
        </Button>
      </div>
    </div>
  );
}