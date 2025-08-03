import SideBar from "../Component/SideBar"
import Styles from "./AppLayout.module.css"
import Map from "../Component/Map";
import User from "../Component/User";
import useAuth from "../hooks/useAuth";

function AppLayout() {
    const {authState}  = useAuth();
    return (
        <div className={Styles.app}>
           <SideBar/>
           <Map/>
           {authState.isLogin && <User/>}
        </div>
    )
}

export default AppLayout
