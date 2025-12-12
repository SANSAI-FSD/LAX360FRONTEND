import "./BubbleBackground.css";

function BubbleBackground() {
  const bubbles = Array.from({ length: 40 }); // number of bubbles

  return (
    <div className="bubble-bg">
      {bubbles.map((_, i) => (
        <span key={i} className="bubble"></span>
      ))}
    </div>
  );
}

export default BubbleBackground;
