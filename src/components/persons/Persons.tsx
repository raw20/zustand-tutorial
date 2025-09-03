import { usePersonStore } from "../../store/store";

export default function Persons() {
  const firstName = usePersonStore((state) => state.firstName);
  const updateFirstName = usePersonStore((state) => state.updateFirstName);
  const removeFirstName = usePersonStore((state) => state.removeFirstName);
  return (
    <main>
      <label>
        First name
        <input
          // Update the "firstName" state
          onChange={(e) => updateFirstName(e.currentTarget.value)}
          value={firstName}
        />
      </label>
      <button onClick={removeFirstName}>초기화</button>
      <p>
        Hello, <strong>{firstName}!</strong>
      </p>
    </main>
  );
}
