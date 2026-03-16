export default function Item({ item, onDeleteItem, onToggleItem }) {
  return (
    <li className="flex items-center gap-5">
      <input
        type="checkbox"
        value={item.packed}
        onChange={() => onToggleItem(item.id)}
        className="h-8 w-8 cursor-pointer rounded-sm"
        style={{ accentColor: "#e5771f" }}
      />
      <span
        className="text-lg font-medium"
        style={{
          fontFamily: "Quicksand, sans-serif",
          fontSize: "2rem",
          textDecoration: item.packed ? "line-through" : "none",
          color: "#ffebb3",
        }}
      >
        {item.quantity} {item.description}
      </span>
      <button
        onClick={() => onDeleteItem(item.id)}
        className="border-none bg-transparent cursor-pointer leading-none transition-transform hover:scale-125 active:scale-95 translate-y-0.5"
        style={{
          fontSize: "1.8rem",
          padding: "0.8rem",
          color: "inherit",
          lineHeight: 1,
        }}
      >
        ❌
      </button>
    </li>
  );
}
