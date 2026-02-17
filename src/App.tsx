import { useState, useEffect } from "react";

function App() {
  const [note, setNote] = useState("");

  useEffect (() => {
    const saved = localStorage.getItem("note");
    if (saved) setNote(saved);
  }, []);

  const save = () => {
    localStorage.setItem("note", note);
  };

  return (
  <div>
    <h1>Mis Notas Aca</h1>
    <textarea 
      value={note}
      onChange={e => setNote(e.target.value)}
    />
    <button onClick={save}>Guardar</button>
  </div>
  );
}

export default App;
