import { useState } from "react";
import Anecdote from "./components/Anecdote";

function App() {
  const anecdotes = [
    "If it hurts, do it more often.",
    "Adding manpower to a late software project makes it later!",
    "The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Premature optimization is the root of all evil.",
    "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    "The only way to go fast, is to go well.",
  ];

  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-2xl">Anecdotes</h1>
      <Anecdote anecdote={anecdotes[selected]} votes={votes[selected]} />
      <div className="flex gap-2">
        <button
          onClick={() =>
            setVotes(() =>
              votes.map((current, index) =>
                index === selected ? ++current : current,
              ),
            )
          }
          className="over:cursor-pointer border-2 border-sky-400 bg-sky-400 px-4 py-2 text-white hover:cursor-pointer hover:bg-white hover:text-sky-400"
        >
          Vote
        </button>
        <button
          onClick={() => setSelected((anecdotes.length * Math.random()) | 0)}
          className="over:cursor-pointer border-2 border-rose-400 bg-rose-400 px-4 py-2 text-white hover:cursor-pointer hover:bg-white hover:text-rose-400"
        >
          Get new anecdote
        </button>
      </div>
    </div>
  );
}

export default App;
