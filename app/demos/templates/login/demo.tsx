"use client";

import { Button, Form, FormSubmit, Input, Password } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="grid min-h-[36rem] w-full place-items-center bg-background p-6">
      <div className="card bg-card text-card-foreground max-w-96 flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="m-0 text-h3 font-strong">Welcome back</h2>
            <p className="m-0 text-sm font-field">
              Sign in to your workspace to continue.
            </p>
          </div>

          <Form
            footer={<FormSubmit className="w-full">Sign in</FormSubmit>}
            onSubmit={async () => {
              await new Promise((resolve) => {
                setTimeout(resolve, 600);
              });
              return true;
            }}
          >
            <Input
              name="email"
              type="email"
              label="Email"
              validate={(value) => (value.length === 0 ? "Email is required" : null)}
            />
            <Password
              name="password"
              label="Password"
              validate={(value) => (value.length === 0 ? "Password is required" : null)}
            />
          </Form>

          <Button data-variant="text" className="self-center">
            Forgot password?
          </Button>
        </div>
      </div>
    </div>
  );
}
