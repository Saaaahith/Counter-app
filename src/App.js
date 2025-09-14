import { useState } from "react";
import "./App.css";
import ScoreCardOps from "./components/ScoreCardOps/ScoreCardOps";
import ScoreCards from "./components/ScoreCards/ScoreCards";

function App() {
  let [score, scoreFunc] = useState(0);
  function counterfunc(value) {
    score = score + value;
    scoreFunc(score);
  }

  return (
    <div className="main-container">
      <ScoreCards score={score} />
      <ScoreCardOps ScoreOperations={counterfunc} />
    </div>
  );
}

export default App;
