import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Header } from "./Components/Header.jsx";
import HelloPage from "./Pages/Hello.jsx";
import RootLayout from "./layout/RootLayout.jsx";
import AboutPage from "./Pages/About.jsx";
import ProjectsPage from "./Pages/Projects.jsx";
import ContactPage from "./Pages/Contact.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: HelloPage,
      },
      {
        path: "/about",
        Component: AboutPage,
      },
      {
        path: "/projects",
        Component: ProjectsPage,
      },
      {
        path: "/contact",
        Component: ContactPage,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>
);
