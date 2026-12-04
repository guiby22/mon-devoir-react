import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/a-propos">À propos</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}