import "./ScoreCardOps.css";
function ScoreCardOps(props) {
  const { ScoreOperations } = props;
  return (
    <div className="button-container">
      <button
        id="counterButton"
        className="button-orange"
        onClick={() => ScoreOperations(1)}
      >
        +1
      </button>
      <button
        id="counterButton2"
        className="button-orange"
        onClick={() => ScoreOperations(-1)}
      >
        -1
      </button>
      <button
        id="counterButton2"
        className="button-orange"
        onClick={() => ScoreOperations(5)}
      >
        +5
      </button>
      <button
        id="counterButton2"
        className="button-orange"
        onClick={() => ScoreOperations(-5)}
      >
        -5
      </button>
    </div>
  );
}
export default ScoreCardOps;
