import { useBearStore } from "../../store/store";

export default function BearCounter() {
  const bears = useBearStore((state) => state.bears);
  return <h1>{bears} bears around here... </h1>;
}
