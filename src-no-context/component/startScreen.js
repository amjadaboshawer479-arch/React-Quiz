function StartScreen({ numQuestions, dispatch }) {
  return (
    <div>
      <h2>welcome To The React Quiz</h2>
      <h3>{numQuestions} Question To Test Your React</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        lets Start
      </button>
    </div>
  );
}

export default StartScreen;
