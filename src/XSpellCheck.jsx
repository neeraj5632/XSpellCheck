import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

const XSpellCheck = () => {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const inputValue = e.target.value;
    setText(inputValue);

    if (inputValue.trim() === "") {
      setSuggestion("");
      return;
    }

    // Split text into words (case insensitive)
    const words = inputValue.split(/\s+/);

    let foundSuggestion = "";
    for (let word of words) {
      const lowerWord = word.toLowerCase();
      if (customDictionary.hasOwnProperty(lowerWord)) {
        foundSuggestion = `Did you mean: ${customDictionary[lowerWord]}?`;
        break;
      }
    }

    setSuggestion(foundSuggestion);
  };

  return (
    <div style={{ textAlign: "left", margin: "20px" }}>
      <h2>Spell Check and Auto-Correction</h2>
      <textarea
        placeholder="Enter text..."
        value={text}
        onChange={handleChange}
        style={{ width: "300px", height: "80px" }}
      />
      {suggestion && <p>{suggestion}</p>}
    </div>
  );
};

export default XSpellCheck;
