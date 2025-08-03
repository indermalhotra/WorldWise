import styles from "./sideBar.module.css";
import Logo from "./Logo";
import AppNav from "./AppNav";
import Copyright from "./Copyright";
import { Outlet } from "react-router-dom";

function SideBar() {
     return (
        <div className={styles.sidebar}>
            <Logo/>
            <AppNav/>

            <Outlet/>
            <Copyright/>
        </div>
    )
}

export default SideBar
