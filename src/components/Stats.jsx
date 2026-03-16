export default function Stats({ items }) {
  if (!items.length)
    return (
      <p
        className="text-center font-bold w-full py-12 px-0"
        style={{
          backgroundColor: "#76c7ad",
          color: "#5a3e2b",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "2.4rem",
          fontWeight: 700,
        }}
      >
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <footer
      className="text-center font-bold w-full py-12 px-0"
      style={{
        backgroundColor: "#76c7ad",
        color: "#5a3e2b",
        fontFamily: "Quicksand, sans-serif",
        fontSize: "2.4rem",
        fontWeight: 700,
      }}
    >
      <em>
        {percentage === 100
          ? "You got everything! Ready to go ✈️"
          : `💼 You have ${numItems} items on your list, and you already packed ${numPacked} (${percentage}%)`}
      </em>
    </footer>
  );
}
