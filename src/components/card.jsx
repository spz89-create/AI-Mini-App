import "./Card.css";

function Card({ title, text }) {
  return (
    <div className="card">
      <h2>{title}</h2>

      <p>{text}</p>

      <button>Read More</button>
    </div>
  );
}

export default Card;