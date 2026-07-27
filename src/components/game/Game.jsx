import React, { useState } from "react";
import styled from "styled-components";
import Button from "../button/button"; // Import the Button component

// Define array of dice images
const diceImages = [
  "./img/dice.png",
  "./img/dice_2.png",
  "./img/dice_3.png",
  "./img/dice_4.png",
  "./img/dice_5.png",
  "./img/dice_6.png",
];

function Game() {
  const [score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null); // State for selected number
  const [showRules, setShowRules] = useState(false); // State for rules visibility
  const [diceImage, setDiceImage] = useState("./img/dice.png"); // State for dice image
  const [betPlaced, setBetPlaced] = useState(false); // State for bet placement

  // Function to handle placing the bet
  const placeBet = (number) => {
    setSelectedNumber(number); // Set the selected number for bet
    setBetPlaced(true); // Mark bet as placed
  };

  // Function to handle dice roll
  const rollDice = () => {
    if (selectedNumber === null) {
      alert("Please select a number to place your bet.");
      return;
    }

    // Simulate dice roll
    const diceNumber = Math.floor(Math.random() * 6) + 1;

    // Update dice image based on diceNumber
    setDiceImage(diceImages[diceNumber - 1]);

    // Check if dice roll matches selected number
    if (diceNumber === selectedNumber) {
      setScore((prevScore) => prevScore + selectedNumber); // Reset score if dice matches selected number
    } else {
      setScore((prevScore) => prevScore - selectedNumber); // Deduct 2 points if dice doesn't match selected number
    }

    setBetPlaced(false); // Reset bet placement
    setSelectedNumber(null); // Reset selected number
  };

  const reset = () => {
    setScore(0); // Reset score logic here
    setSelectedNumber(null); // Reset selected number
    setDiceImage("./img/dice.png"); // Reset dice image
  };

  const toggleRules = () => {
    setShowRules(!showRules); // Toggle rules visibility
  };

  return (
    <Container>
      <Navigation>
        <ScoreContainer>
          <h1>{score}</h1>
          <P>Total Score</P>
        </ScoreContainer>
        <ButtonBox>
          <ButtonContainer>
            {[1, 2, 3, 4, 5, 6].map((number) => (
              <Button
                key={number}
                number={number}
                onClick={() => placeBet(number)}
                active={selectedNumber === number && betPlaced}
              >
                {number}
              </Button>
            ))}
          </ButtonContainer>
          <P>Select Number to Place Bet</P>
        </ButtonBox>
      </Navigation>
      <Mainbox>
        <CenterBox>
          <DiceBox onClick={rollDice}>
            <img src={diceImage} alt="Dice" />
            <P>Click on the Dice to Roll</P>
          </DiceBox>
        </CenterBox>
        <RulesContainer show={showRules}>
          <h2>How to play dice game</h2>
          <p>1.Select any number</p>
          <p>
            2.After clicking on the dice, if the selected number is equal to the
            dice number, you will get the same points as the dice.
          </p>
          <p>
            3.If you guess incorrectly, 2 points will be deducted from your score.
          </p>
        </RulesContainer>
      </Mainbox>
      <ButtonsContainer>
        <ResetButton onClick={reset}>Reset Score</ResetButton>
        <RulesButton onClick={toggleRules}>Show rules</RulesButton>
      </ButtonsContainer>
    </Container>
  );
}

export default Game;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
`;

const Mainbox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center; /* Align items vertically */
  justify-content: center; /* Center items horizontally */
  gap: 36px; /* Adjust the gap between children */
  max-width: 800px; /* Adjust as needed */
  margin: 0 auto; /* Center align horizontally */
`;

const CenterBox = styled.div`
  flex: 1; /* Take up remaining space */
  display: flex;
  justify-content: center;
`;

const DiceBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  cursor: pointer; /* Indicate that the dice box is clickable */

  img {
    height: 250px;
    width: 250px;
  }

  p {
    font-size: 24px;
    font-weight: bold;
    margin-top: 10px;
  }
`;

const RulesContainer = styled.div`
  display: ${(props) => (props.show ? "block" : "none")};
  text-align: left;
  width: 220px;
  padding: 20px;
  background-color: #fbf1f1;
  border: 1px solid black;
  margin-left: 20px; /* Space between DiceBox and RulesContainer */
  align-self: flex-start; /* Align to the left */
`;

const Navigation = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1280px;
  height: 151px;
  margin: 0 auto; /* Adjust margin for vertical spacing */
  padding-bottom: 20px;
  padding-top: 10px;
`;

const ScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 151px;

  h1 {
    margin: 0;
    font-size: 48px;
  }
`;

const ButtonBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 30px;
  height: 138px;
  width: 552px;
`;

const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

const P = styled.p`
  align-self: flex-end;
  margin: 0;
  font-size: 24px;
`;

const ButtonsContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  gap: 20px; /* Adjust the gap between buttons */
  margin-top: 20px;
`;

const ResetButton = styled.button`
  height: 44px;
  width: 220px;
  text-align: center;
  border-radius: 5px;
  padding: 10px 20px;
  background-color: white;
  color: #0a0000;
  border: 1px solid black;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s, color 0.3s;

  &:hover {
    background-color: black;
    color: white;
  }
`;

const RulesButton = styled.button`
  height: 44px;
  width: 220px;
  text-align: center;
  border-radius: 5px;
  padding: 10px 20px;
  background-color: white;
  color: #0a0000;
  border: 1px solid black;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: black;
    color: white;
  }
`;

const StyledButton = styled(Button)`
  ${(props) =>
    props.active &&
    `
    background-color: black;
    color: white;
  `}
`;
