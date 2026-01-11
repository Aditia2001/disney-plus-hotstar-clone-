import type { PropsWithChildren } from "react";
import styles from "./index.module.css";
import clsx from "clsx";
import { Link } from "react-router-dom";
import type { User } from "firebase/auth";

interface MenuItemProp {
  icon: string;
  url?: string;
  onClick?: () => void;
}

interface SidebarProps {
  onLogout: () => void;
  user: User | null;
}

const MenuItem = (props: PropsWithChildren<MenuItemProp>) => {
  const { children, icon, url, onClick } = props;

  return (
    <li className={styles.menuItem}>
      {url ? (
        <Link to={url} className={styles.link}>
          <span
            className={clsx(["material-symbols-outlined", styles.menuIcon])}
          >
            {icon}
          </span>
          <span className={styles.menuName}>{children}</span>
        </Link>
      ) : (
        <>
          <span
            onClick={onClick}
            className={clsx(["material-symbols-outlined", styles.menuIcon])}
          >
            {icon}
          </span>
          <span className={styles.menuName}>{children}</span>
        </>
      )}
    </li>
  );
};

const Sidebar = (props: SidebarProps) => {
  const { onLogout, user } = props;
  return (
    <nav className={styles.container}>
      <img
        width="51px"
        className={styles.logo}
        src="https://img.hotstar.com/image/upload/v1710482713/feature/rebranding/disney-plus-hotstar-logo.svg"
      />
      <ul className={styles.menuWrapper}>
        {!user && (
          <MenuItem url="/login" icon="account_circle">
            Login
          </MenuItem>
        )}
        <MenuItem url="/search" icon="search">
          Search
        </MenuItem>
        <MenuItem url="/" icon="home">
          Home
        </MenuItem>
        <MenuItem url="/movies" icon="movie">
          Movies
        </MenuItem>
        <MenuItem url="/tvseries" icon="tv_gen">
          Series
        </MenuItem>
        {user && (
          <MenuItem onClick={onLogout} icon="logout">
            Logout
          </MenuItem>
        )}
      </ul>
      <div className={styles.overlay} />
    </nav>
  );
};

export default Sidebar;
