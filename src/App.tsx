import "./App.css";
import BearCounter from "./components/bears/BearCounter";
import Controls from "./components/bears/Controls";
import Persons from "./components/persons/Persons";

function App() {
  return (
    <>
      <div>
        <BearCounter />
        <Controls />
        <Persons />
      </div>
    </>
  );
}

export default App;
