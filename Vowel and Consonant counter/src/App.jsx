import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [vowels, setVowels] = useState(0);
  const [consonants, setConsonants] = useState(0);

  const countLetters = () => {
    let vowelCount = 0;
    let consonantCount = 0;

    for (let char of text.toLowerCase()) {
      if ("aeiou".includes(char)) {
        vowelCount++;
      } else if (char >= "a" && char <= "z") {
        consonantCount++;
      }
    }

    setVowels(vowelCount);
    setConsonants(consonantCount);
  };

  const clearText = () => {
    setText("");
    setVowels(0);
    setConsonants(0);
  };

  return (
    <div className="container">
      <h1>Vowel and Consonant Counter</h1>

      <textarea
        placeholder="Enter your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <div className="buttons">
        <button onClick={countLetters}>Count</button>
        <button onClick={clearText}>Clear</button>
      </div>

      <div className="result">
        <h2>Results</h2>
        <p>Vowels : {vowels}</p>
        <p>Consonants : {consonants}</p>
      </div>
    </div>
  );
}

export default App;