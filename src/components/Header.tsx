import { Button } from "@mui/material";
import { Link } from "react-router";

function Header() {
  return (
    <header>
      <h2>Task-tracker!</h2>
      <ul>
        <Link to={"/"}>
          <li>Home</li>
        </Link>
        <Link to={'/todos'}>
          <li>Todos</li>
        </Link>
        <Link to={'/products'}>
          <li>Products</li>
        </Link>
      </ul>
        <Button variant="outlined">Войти</Button>
    </header>
  );
}

export default Header;
