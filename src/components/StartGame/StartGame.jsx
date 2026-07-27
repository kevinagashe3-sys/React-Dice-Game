import styled from "styled-components";
import React from "react";

const StartGame = ({ toggle }) => {
  return (
    <Container>
      <div>
        <img src="./img/dices 1.png" alt="xyz" />
      </div>
      <div>
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
         <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  );
};

export default StartGame;

const Button = styled.button`
  background-color: black;
  border-color: black;
  padding: 10px 18px;
  min-width: 220px;
  color: white;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s, color 0.3s;

  &:hover {
    border-color:black;
    background-color: white;
    color: black;
  }
`;

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  padding-top: 100px;

  img {
    max-width: 100%;
    height: auto;
  }

  h1 {
    font-size: 2rem;
    margin-bottom: 20px;
  }
`;
