import { LoadingState } from "../index";

export default function Demo() {
  return (
    <div className="space-y-6 p-6">
      <LoadingState variant="list" />
      <LoadingState variant="card" count={3} />
    </div>
  );
}
