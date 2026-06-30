import "./../styles/Button.css";

function Button({ text, type, onClick }) {
  return (
    <button
      type={type}
      className="btn"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;