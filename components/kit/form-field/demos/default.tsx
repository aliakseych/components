import { Input } from "@/components/ui/input";
import { FormField } from "../index";

export default function Demo() {
  return (
    <div className="max-w-sm space-y-5 p-6">
      <FormField label="Project name" hint="Shown in the sidebar and on invoices.">
        <Input defaultValue="Northwind" />
      </FormField>
      <FormField label="Email" error="Enter an email like name@example.com.">
        <Input defaultValue="name@" />
      </FormField>
    </div>
  );
}
