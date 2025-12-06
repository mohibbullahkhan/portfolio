import { NavLink } from "react-router"; // make sure it's react-router-dom
import { THEME_COLORS } from "../config/theme";

export const Header = () => {
  const navItems = [
    { name: "_hello", path: "/", label: "Hello" },
    { name: "_about-me", path: "/about", label: "About Me" },
    { name: "_projects", path: "/projects", label: "Projects" },
    { name: "_contact-me", path: "/contact", label: "Contact Me" },
  ];

  const renderNavItem = (item) => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) =>
        `relative cursor-pointer transition-all duration-300 group hover:bg-sidebarBg ${
          isActive ? "border-b-2" : ""
        }`
      }
      style={({ isActive }) => ({
        borderBottomColor: isActive ? THEME_COLORS.accent : "transparent",
        borderBottomWidth: isActive ? "2px" : "0",
        color: THEME_COLORS.text,
      })}
    >
      <span className="px-5 py-3 text-sm">{item.name}</span>
    </NavLink>
  );

  return (
    <header
      className="flex justify-between"
      style={{
        backgroundColor: THEME_COLORS.bg,
        borderBottom: `1px solid ${THEME_COLORS.border}`,
      }}
    >
      {/* Left Section */}
      <div className="hidden sm:flex">
        <div
          className="py-3 px-5 text-sm font-semibold"
          style={{
            color: THEME_COLORS.text,
            borderRight: `1px solid ${THEME_COLORS.border}`,
          }}
        >
          mohibbullah-khan
        </div>
        <nav className="flex items-stretch">{navItems.map(renderNavItem)}</nav>
      </div>

      {/* Mobile Menu */}
      <div className="sm:hidden flex flex-grow justify-between">
        <div
          className="py-3 px-3 text-sm font-semibold"
          style={{ color: THEME_COLORS.text }}
        >
          {/* Show current page name on mobile */}
          <NavLink
            to="/"
            style={{ color: THEME_COLORS.text, textDecoration: "none" }}
          >
            mohibbullah-khan
          </NavLink>
        </div>
        <nav
          className="flex items-stretch border-l"
          style={{ borderColor: THEME_COLORS.border }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-2 text-sm transition-colors ${
                  isActive ? "bg-sidebarBg" : "hover:bg-sidebarBg"
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? THEME_COLORS.accent : THEME_COLORS.text,
                borderBottom: isActive
                  ? `2px solid ${THEME_COLORS.accent}`
                  : "none",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};
