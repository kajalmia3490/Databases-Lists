import { useState } from "react";
import "./App.css";
import { companies } from "./companies";

export default function App() {
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");
  const [copiedItems, setCopiedItems] = useState([]);

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }

      const id = Date.now();

      setCopiedItems((prev) => [...prev, { id, text }]);

      // remove after 2s
      setTimeout(() => {
        setCopiedItems((prev) => prev.filter((item) => item.id !== id));
      }, 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const filtered = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h1 className="title">NICE Company Databases List</h1>

      <input
        type="text"
        placeholder="Search By Company Name or Code"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="list">
        {filtered.map((item, index) => {
          const dbName = item.code;
          const dsn = `dsn${item.code}`;

          return (
            <div key={index} className="card">
              <div className="left">
                <h2>{item.name}</h2>
                <p>{item.code}</p>
              </div>

              <div className="right">
                <div className="box">
                  <span>{dbName}</span>
                  <button onClick={() => copyText(dbName)}>
                    {copiedItems.find((i) => i.text === dbName) ? "✔" : "Copy"}
                  </button>
                </div>

                <div className="box">
                  <span>{dsn}</span>
                  <button onClick={() => copyText(dsn)}>
                    {copiedItems.find((i) => i.text === dsn) ? "✔" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && <p className="no-result">No results found</p>}
        {copied && <div className="toast">Copied: {copied}</div>}
      </div>

      <div className="toast-container">
        {copiedItems.map((item) => (
          <div key={item.id} className="toast">
            Copied: {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}
