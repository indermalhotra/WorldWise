import { NavLink } from "react-router-dom";
import styles from "./PageNav.module.css";
import Logo from "../Component/Logo";
import useAuth from "../hooks/useAuth";

function PageNav() {
  const { logout, authState } = useAuth();
  return (
    <nav className={styles.nav}>
      <Logo />
      <ul>
        <li>
          <NavLink to="/product">Product</NavLink>
        </li>
        <li>
          <NavLink to="/pricing">Pricing</NavLink>
        </li>
        {authState.isLogin === true ? (
          <li>
            <button onClick={logout}>Logout</button>
          </li>
        ) : (
          <li>
            <NavLink to="/login" className={styles.ctaLink}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default PageNav;
