import "./Header.css";
const words = ["Fundamental", "Crucial", "Core"];

function genWords(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  return (
    <header>
      <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {words[genWords(2)]} React concepts you will need for almost any app you
        are going to build!
      </p>
    </header>
  );
}
