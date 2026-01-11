import Sidebar from "./Sidebar";
import Page from "./Page";
import { useOutlet } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";
import useAuthState from "../../Hooks/useAuthState";

const Layout = () => {
  // const { children } = props;

  const { logout } = useAuth();
  const user = useAuthState();
  const handleLogout = () => {
    console.log("Clicked");

    logout();
  };
  const outlet = useOutlet(); //membalikan children dalam path/  isinya adalah children children pada router
  return (
    <div>
      <Sidebar user={user} onLogout={handleLogout} />
      <Page>{outlet}</Page>
    </div>
  );
};

export default Layout;
