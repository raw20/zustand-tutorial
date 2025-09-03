import useBearSotre from "../../store/store";

export default function Controls() {
  const increasePopulation = useBearSotre((state) => state.increasePopulation);
  const removeAllBears = useBearSotre((state) => state.removeAllBears);
  const updateBears = useBearSotre((state) => state.updateBears);
  return (
    <div>
      <button onClick={increasePopulation}>1씩 추가</button>
      <button onClick={removeAllBears}>0으로 초기화</button>
      <button onClick={() => updateBears(20)}>20개로 업데이트</button>
    </div>
  );
}
