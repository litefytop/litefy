import { Form, FormSubmit, Input, Select, MultiSelect } from "@/ui/skins";

const plans = [
  { label: "Free", value: "free" },
  { label: "Pro", value: "pro" },
  { label: "Team", value: "team" },
];

const tags = [
  { label: "Design", value: "design" },
  { label: "Engineering", value: "engineering" },
  { label: "Marketing", value: "marketing" },
];

export default function Demo() {
  return (
    <Form labelLayout="horizontal" onSubmit={() => Promise.resolve(true)} footer={<FormSubmit>Submit</FormSubmit>}>
      <Input name="name" label="Name" placeholder="Label left of the control" />
      <Select name="plan" label="Plan" options={plans} placeholder="Choose a plan" />
      <MultiSelect name="tags" label="Tags" options={tags} />
    </Form>
  );
}
