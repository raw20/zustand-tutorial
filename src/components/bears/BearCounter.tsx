import useBearSotre from "../../store/store";

export default function BearCounter() {
  const bears = useBearSotre((state) => state.bears);
  return <h1>{bears} bears around here... </h1>;
}
