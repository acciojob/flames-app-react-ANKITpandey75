import React, { useState } from "react";
import "./../styles/App.css";

function App() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [answer, setAnswer] = useState("");

  const calculateRelationship = () => {
    if (name1 === "" || name2 === "") {
      setAnswer("Please Enter valid input");
      return;
    }

    const secondNameLetters = name2.split("");
    const remainingFirstNameLetters = [];

    for (let i = 0; i < name1.length; i++) {
      const matchingIndex = secondNameLetters.indexOf(name1[i]);

      if (matchingIndex !== -1) {
        secondNameLetters.splice(matchingIndex, 1);
      } else {
        remainingFirstNameLetters.push(name1[i]);
      }
    }

    const remainingLettersCount =
      remainingFirstNameLetters.length + secondNameLetters.length;

    const relationships = {
      1: "Friends",
      2: "Love",
      3: "Affection",
      4: "Marriage",
      5: "Enemy",
      0: "Siblings",
    };

    setAnswer(relationships[remainingLettersCount % 6]);
  };

  const clearForm = () => {
    setName1("");
    setName2("");
    setAnswer("");
  };

  return (
    <div id="main">
      <input
        data-testid="input1"
        name="name1"
        type="text"
        placeholder="Enter first name"
        value={name1}
        onChange={(event) => setName1(event.target.value)}
      />

      <input
        data-testid="input2"
        name="name2"
        type="text"
        placeholder="Enter second name"
        value={name2}
        onChange={(event) => setName2(event.target.value)}
      />

      <button
        data-testid="calculate_relationship"
        name="calculate_relationship"
        type="button"
        onClick={calculateRelationship}
      >
        Calculate Relationship Future
      </button>

      <button
        data-testid="clear"
        name="clear"
        type="button"
        onClick={clearForm}
      >
        Clear
      </button>

      <h3 data-testid="answer">{answer}</h3>
    </div>
  );
}

export default App;