import { useState } from "react";
import Anecdote from "./components/Anecdote";
import Button from "./components/Button";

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

  const mostVoted = votes.indexOf(Math.max(...votes));

  function generateUniqueNumber(min, max, previous) {
    const next = Math.floor(Math.random() * max) + min;
    return next !== previous ? next : generateUniqueNumber(min, max, previous);
  }

  return (
    <div className="m-4 flex flex-col gap-2">
      <header>
        <h1 className="text-4xl font-bold">Anecdotes</h1>
      </header>
      <main className="flex flex-col gap-2 [&>div]:flex [&>div]:flex-col [&>div]:gap-2">
        <div>
          <h2 className="text-xl font-bold">Anecdote #{selected + 1}</h2>
          <Anecdote anecdote={anecdotes[selected]} votes={votes[selected]} />
          <div className="flex gap-2">
            <Button
              className="border-sky-400 bg-sky-400 hover:text-sky-400"
              handleClick={() =>
                setVotes(() =>
                  votes.map((current, index) =>
                    index === selected ? ++current : current,
                  ),
                )
              }
              text="Vote"
            />
            <Button
              className="border-rose-400 bg-rose-400 hover:text-rose-400"
              handleClick={() =>
                setSelected(generateUniqueNumber(0, anecdotes.length, selected))
              }
              text="Get new anecdote"
            />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold">Most voted anecdote</h2>
          <Anecdote anecdote={anecdotes[mostVoted]} votes={votes[mostVoted]} />
        </div>
      </main>
    </div>
  );
}

export default App;
