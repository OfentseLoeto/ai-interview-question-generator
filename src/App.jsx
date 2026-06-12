import { useState } from "react";

function App() {
  const [jobTitle, setJobTitle] = useState("");
  const [questions, setQuestion] = useState([]),

  const handleGenerateQuestions = () => {
    console.log(jobTitle);

    const sampleQuestions = [
      "How would you handle a difficult customer?",
      "How do you prioritize customer relationship?",
      "Describe a time you improved customer satisfaction.",
    ];

    setQuestions(sampleQuestions);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>AI Interview Question Generator</h1>

      <input
        type="text"
        spaceholder="Enter job title"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px",
        }}
      />

      <button onClick={handleGenerateQuestions}>
        Generate Questions
      </button>

      <div style={{ marginTop: "20px" }}>
        {questions.map((question, index) => (
          <p key={index}>
            {index +1}. {question}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;