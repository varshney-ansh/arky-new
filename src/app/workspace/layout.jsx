import '../../clientComponents/BoardPage/board-tailwind.css';

export default function Layout({ chat, board }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ flex: 1, borderRight: "1px solid var(--dimmed-1)" }}>{chat}</div>
      <div id="board-container" style={{ flex: 2 }}>{board}</div>
    </div>
  );
}
