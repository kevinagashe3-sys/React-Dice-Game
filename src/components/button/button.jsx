import React from "react";
import styled from "styled-components";

const Button = ({ number, onClick, active, children }) => {
  return (
    <StyledButton onClick={() => onClick(number)} active={active}>
      {children}
    </StyledButton>
  );
};

export default Button;

const StyledButton = styled.button`
  font-size: 20px;
    height: 70px;
    width: 70px;
    text-align: center;
    padding: 10px 20px;
    background-color: white;
    color: #0a0000;
    border: none;
    border-color: black;
    border-style: solid;
    border-radius: 15px;
    font-weight: bold;
  background-color: ${(props) => (props.active ? "black" : "white")};
  color: ${(props) => (props.active ? "white" : "#0a0000")};
  border: 1px solid black;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s, color 0.3s;

  &:hover {
    background-color: black;
    color: white;
  }
`;
