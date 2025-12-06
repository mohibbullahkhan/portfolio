import { THEME_COLORS } from "../config/theme";
import { Github, Linkedin } from "lucide-react";
export const Footer = () => (
  <footer
    className="fixed bottom-0 left-0 right-0 flex items-center h-8 text-xs z-10"
    style={{
      backgroundColor: THEME_COLORS.bg,
      borderTop: `1px solid ${THEME_COLORS.border}`,
    }}
  >
    {/* Left Section - Hidden on small screens */}
    <div
      className="hidden sm:flex items-center px-4 h-full"
      style={{
        borderRight: `1px solid ${THEME_COLORS.border}`,
        color: THEME_COLORS.text,
      }}
    >
      find me in:
    </div>

    {/* Social Links (GitHub, LinkedIn) - Always visible */}
    <div className="flex items-center h-full">
      <a
        href="https://github.com/mohibbullahkhan"
        target="_blank"
        className="flex items-center px-3 h-full transition-colors hover:bg-sidebarBg"
        style={{
          color: THEME_COLORS.text,
          borderRight: `1px solid ${THEME_COLORS.border}`,
        }}
      >
        <Github
          size={14}
          className="mr-1"
          style={{ color: THEME_COLORS.green }}
        />
        X
      </a>
      <a
        href="https://www.linkedin.com/in/mohibbullahkhan/"
        target="_blank"
        className="flex items-center px-3 h-full transition-colors hover:bg-sidebarBg"
        style={{ color: THEME_COLORS.text }}
      >
        <Linkedin
          size={14}
          className="mr-1"
          style={{ color: THEME_COLORS.teal }}
        />
        in
      </a>
    </div>

    {/* Right Section (Filler) - Hidden on small screens */}
    <div className="flex-grow hidden sm:flex justify-end items-center h-full">
      <div
        className="px-4 text-xs"
        style={{
          color: THEME_COLORS.comment,
          borderLeft: `1px solid ${THEME_COLORS.border}`,
        }}
      >
        (Status: Online)
      </div>
    </div>
  </footer>
);
