import { Form, FormSubmit, Input, Select } from "@/ui/skins";

const plans = [
  { label: "Free", value: "free" },
  { label: "Pro", value: "pro" },
  { label: "Team", value: "team" },
];

export default function Demo() {
  return (
    <Form
      columns={2}
      header={
        <div className="flex flex-col gap-1">
          <h3 className="m-0 text-h4 font-strong">Create account</h3>
          <p className="m-0 text-sm font-field">Fields flow into two 20rem columns.</p>
        </div>
      }
      onSubmit={() => Promise.resolve(true)}
      footer={<FormSubmit className="w-full">Submit</FormSubmit>}
    >
      <Input name="firstName" label="First name" placeholder="First column" />
      <Input name="lastName" label="Last name" placeholder="Second column" />
      <Select name="plan" label="Plan" options={plans} placeholder="Choose a plan" />
      <Input name="email" label="Email" type="email" placeholder="name@example.com" />
    </Form>
  );
}
