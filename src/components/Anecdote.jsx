function Anecdote(props) {
  return (
    <div>
      <p className="ml-4 italic">{props.anecdote}</p>
      <span className="text-sm">Votes: {props.votes}</span>
    </div>
  );
}

export default Anecdote;
