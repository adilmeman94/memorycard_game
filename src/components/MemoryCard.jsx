import React from "react";
import Box from "@mui/material/Box";

const MemoryCard = ({ card, onClick }) => {
  return (
    <Box onClick={onClick}>
      <Box
        sx={{
          cursor: "pointer",
          width: 100,
          height: 100,
          border: "1px solid black",
          backgroundColor: card.isFlipped ? "#fff" : "grey",
        }}
      >
        <img
          src={card.isFlipped ? card.url : "/src/assets/questionMark.jpg"}
          alt="Card"
          width={100}
          height={100}
        />
      </Box>
    </Box>
  );
};

export default MemoryCard;
