import { useState } from "react";
import "./App.css";

import DefaultInput from "./components/DefaultInput";
import DefaultButton from "./components/DefaultButton";

function App() {
  const [nome, setNome] = useState("");
  const [nomeExibido, setNomeExibido] = useState("");

  function handleClick() {
    setNomeExibido(nome);
  }

  return (
    <div className="container">
      <h1>Tela Login</h1>

      <DefaultInput
        value={nome}
        onChange={setNome}
      />

      <DefaultButton
        onClick={handleClick}
      />

      <h2>{nomeExibido}</h2>
    </div>
  );
}

export default App;