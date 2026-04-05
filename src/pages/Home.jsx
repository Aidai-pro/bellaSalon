import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="container">
      <h1 className="title">Cosmos Cinema</h1>
      <p className="subtitle">Добро пожаловать в мир кино!</p>
      <div className="buttonContainer">
        <Link to="/register" className="link">Регистрация</Link>
        <Link to="/login" className="linkGreen">Вход</Link>
      </div>
    </div>
  );
};

export default Home;