import { useState } from "react";

export default function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;
    const newItem = { description, quantity, packed: false, id: Date.now() };
    onAddItems(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-center flex-wrap gap-3 py-11 px-0"
      style={{ backgroundColor: "#e5771f" }}
    >
      <h3
        className="font-bold"
        style={{
          marginRight: "1.6rem",
          fontSize: "2.4rem",
          fontFamily: "Quicksand, sans-serif",
          color: "#5a3e2b",
        }}
      >
        What do you need for your 😍 trip?
      </h3>

      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="rounded-full border-none outline-none cursor-pointer font-bold transition-opacity hover:opacity-80"
        style={{
          backgroundColor: "#ffebb3",
          color: "#5a3e2b",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.8rem",
          fontWeight: 700,
          padding: "1.2rem 3.2rem",
        }}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="rounded-full border-none outline-none font-bold transition-opacity focus:opacity-90"
        style={{
          backgroundColor: "#ffebb3",
          color: "#5a3e2b",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.8rem",
          fontWeight: 700,
          padding: "1.2rem 3.2rem",
        }}
      />

      <button
        className="uppercase rounded-full border-none cursor-pointer font-bold transition-all hover:opacity-90 active:scale-95"
        style={{
          backgroundColor: "#76c7ad",
          color: "#5a3e2b",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.8rem",
          fontWeight: 700,
          padding: "1.2rem 3.2rem",
        }}
      >
        Add
      </button>
    </form>
  );
}
