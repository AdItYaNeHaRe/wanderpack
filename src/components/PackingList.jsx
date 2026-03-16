import { useState } from "react";
import Item from "./Item";

export default function PackingList({
  items,
  onDeleteItem,
  onToggleItem,
  onClearList,
}) {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems;
  if (sortBy === "input") sortedItems = items;
  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <div
      className="flex flex-col items-center justify-between gap-12 px-0 py-16"
      style={{ backgroundColor: "#5a3e2b", color: "#ffebb3" }}
    >
      {/* Items Grid */}
      <ul
        className="w-4/5 overflow-auto grid gap-5 list-none"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          alignContent: "start",
        }}
      >
        {sortedItems.map((item) => (
          <Item
            item={item}
            onDeleteItem={onDeleteItem}
            onToggleItem={onToggleItem}
            key={item.id}
          />
        ))}
      </ul>

      {/* Actions Bar */}
      <div className="flex items-center justify-center">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="uppercase font-bold cursor-pointer rounded-full mx-3 border-none outline-none"
          style={{
            backgroundColor: "#ffebb3",
            color: "#5a3e2b",
            fontFamily: "Quicksand, sans-serif",
            fontSize: "1.4rem",
            fontWeight: 700,
            padding: "0.8rem 2.4rem",
          }}
        >
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>

        <button
          onClick={onClearList}
          className="uppercase font-bold cursor-pointer rounded-full mx-3 border-none outline-none transition-opacity hover:opacity-80 active:scale-95"
          style={{
            backgroundColor: "#ffebb3",
            color: "#5a3e2b",
            fontFamily: "Quicksand, sans-serif",
            fontSize: "1.4rem",
            fontWeight: 700,
            padding: "0.8rem 2.4rem",
          }}
        >
          Clear list
        </button>
      </div>
    </div>
  );
}
