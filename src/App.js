// src/App.js
import React from "react";
import "./App.css";

function App() {
  return (
    <div dangerouslySetInnerHTML={{ __html: document.getElementById('root-html')?.innerHTML || "" }} />
  );
}

export default App;
