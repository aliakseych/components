import { useState } from "react";
import { FilterBar } from "../index";

const topics: Record<string, string[]> = {
  math: ["Algebra", "Geometry"],
  science: ["Biology", "Physics", "Chemistry"],
};

export default function Demo() {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState<string>();
  const [topic, setTopic] = useState<string>();
  const count = topic ? 4 : subject ? 12 : 30;
  return (
    <div className="p-6">
      <FilterBar
        search={{ value: q, onChange: setQ, placeholder: "Search questions" }}
        selects={[
          { id: "subject", label: "Subject", value: subject, options: [{ value: "math", label: "Math" }, { value: "science", label: "Science" }] },
          {
            id: "topic",
            label: "Topic",
            value: topic,
            disabled: !subject,
            disabledHint: "Select a subject first",
            options: (subject ? topics[subject] : []).map((t) => ({ value: t.toLowerCase(), label: t })),
          },
        ]}
        onSelectChange={(id, v) => {
          if (id === "subject") {
            setSubject(v);
            setTopic(undefined);
          } else setTopic(v);
        }}
        count={count}
        onApply={() => {}}
      />
    </div>
  );
}
