import "./ScoreCards.css";
function ScoreCards(props) {
  const { score } = props;
  return (
    <div className="score-board-container">
      <h1 id="counterElement">{score}</h1>
    </div>
  );
}
export default ScoreCards;
