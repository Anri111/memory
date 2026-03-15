import React, { useState, useEffect } from "react";
import "./App.css";

const emojis = ["🐶","🐱","🐭","🐹","🦊","🐻","🐼","🐸"];

function App() {

  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [lockBoard, setLockBoard] = useState(false);

  useEffect(() => {
    startGame();
  }, []);

  function startGame(){
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        flipped: false,
        matched: false
      }));

    setCards(shuffled);
  }

  function handleClick(card){

    if(lockBoard || card.flipped || card.matched) return;

    const updatedCards = cards.map(c =>
      c.id === card.id ? {...c, flipped: true} : c
    );

    setCards(updatedCards);

    if(!firstCard){
      setFirstCard(card);
    }else{
      setSecondCard(card);
      setLockBoard(true);
    }
  }

  useEffect(() => {

    if(firstCard && secondCard){

      if(firstCard.emoji === secondCard.emoji){

        setCards(prev =>
          prev.map(c =>
            c.emoji === firstCard.emoji
              ? {...c, matched:true}
              : c
          )
        );

        resetTurn();

      }else{

        setTimeout(() => {
          setCards(prev =>
            prev.map(c =>
              c.id === firstCard.id || c.id === secondCard.id
                ? {...c, flipped:false}
                : c
            )
          );

          resetTurn();

        },1000);
      }
    }

  },[secondCard]);

  function resetTurn(){
    setFirstCard(null);
    setSecondCard(null);
    setLockBoard(false);
  }

  return (
    <div className="App">

      <h1>Memory Game</h1>

      <div className="board">
        {cards.map(card => (
          <div
            key={card.id}
            className={`card ${card.flipped || card.matched ? "flipped" : ""}`}
            onClick={() => handleClick(card)}
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;