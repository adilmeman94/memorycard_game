import { useEffect, useState } from "react";
import "./App.css";
import { Box, Grid } from "@mui/material";
import { PokemonCards } from "./utils/PokemonCards";
import MemoryCard from "./components/MemoryCard";

function App() {
  const [count, setCount] = useState(0);
  const [flippedCards, setFlippedCards] = useState(PokemonCards);

  const handleCardClick = (card) => {
    const updatedCards = flippedCards.map((c) =>
      c.id === card.id ? { ...c, isFlipped: !c.isFlipped } : c
    );
    setFlippedCards(updatedCards);
    setCount(count + 1);
  };

  const keepFlippedOrNot = (flipped) => {
    if (flipped[0].url === flipped[1].url) {
      setFlippedCards((prevCards) =>
        prevCards.map((card) =>
          card.url === flipped[0].url ? { ...card, isFlipped: true } : card
        )
      );
    } else {
      setTimeout(() => {
        setFlippedCards((prevCards) =>
          prevCards.map((card) =>
            card.isFlipped &&
            (card.id === flipped[0].id || card.id === flipped[1].id)
              ? { ...card, isFlipped: false }
              : card
          )
        );
      }, 1000);
    }
  };

  useEffect(() => {
    const flipped = flippedCards.filter((card) => card.isFlipped);
    if (flipped.length >= 2) {
      // keepFlippedOrNot(flipped);
    }
  }, [flippedCards, count]);

  console.log(flippedCards, "flippedCards");

  return (
    <>
      <h1>Gotta Catch 'Em All</h1>
      <h3>Number of Moves {count}</h3>
      <Box>
        <Grid container spacing={2} sx={{ width: 500 }}>
          {flippedCards.map((card) => (
            <MemoryCard card={card} onClick={() => handleCardClick(card)} />
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default App;
