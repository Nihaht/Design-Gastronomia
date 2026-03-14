import { createBrowserRouter } from "react-router";
import { MainLayout } from "./layout/MainLayout";
import { Dashboard } from "./pages/Dashboard";
import { Wizard } from "./pages/Wizard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "wizard", Component: Wizard },
    ],
  },
]);