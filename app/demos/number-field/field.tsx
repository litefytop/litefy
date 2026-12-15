"use client";

import { FormField, NumberField } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="mx-auto flex w-full max-w-[20rem] flex-col gap-6">
      <NumberField
        label="Quantity"
        description="Between 1 and 99"
        name="quantity"
        positiveInteger
        min={1}
        max={99}
        defaultValue={1}
      />
      <FormField
        name="price"
        validate={(value) =>
          value === "" || parseFloat(value) > 0 ? true : "Must be greater than 0"
        }
        validateTrigger="blur"
      >
        {(field) => (
          <NumberField
            label="Price"
            prefix="$"
            name="price"
            min={0}
            max={999}
            step={0.01}
            defaultValue={9.99}
            {...field}
          />
        )}
      </FormField>
    </div>
  );
}
