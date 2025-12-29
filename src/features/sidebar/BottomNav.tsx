import { NavLink } from "react-router-dom";
import { Home, Search, User } from "lucide-react";

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-white flex justify-around py-2 md:hidden">
      <NavLink to="/">
        <Home />
      </NavLink>
      <NavLink to="/search">
        <Search />
      </NavLink>
      <NavLink to="/profile/prashant">
        <User />
      </NavLink>
    </nav>
  );
}
