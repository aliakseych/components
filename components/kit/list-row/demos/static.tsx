import { List } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <List
        items={[
          { id: "1", title: "Seats", meta: "Billed monthly", trailing: "12" },
          { id: "2", title: "Storage", meta: "Of 100 GB", trailing: "42 GB" },
        ]}
      />
    </div>
  );
}
