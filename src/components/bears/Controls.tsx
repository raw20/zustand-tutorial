import { useBearStore } from "../../store/store";

export default function Controls() {
  const increasePopulation = useBearStore((state) => state.increasePopulation);
  const removeAllBears = useBearStore((state) => state.removeAllBears);
  const updateBears = useBearStore((state) => state.updateBears);
  return (
    <div>
      <button onClick={increasePopulation}>1씩 추가</button>
      <button onClick={removeAllBears}>0으로 초기화</button>
      <button onClick={() => updateBears(20)}>20개로 업데이트</button>
    </div>
  );
}
