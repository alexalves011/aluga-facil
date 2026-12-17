import { createBrowserRouter } from "react-router-dom";

import { RootLayout } from "@/Components/layout/RootLayout";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: (
          <>
            <HomePage />
          </>
        ),
      },
      {
        path: "/login",
        element: (
          <>
            <LoginPage />
          </>
        ),
      },
      {
        path: "/cadastro",
        element: (
          <>
            <RegisterPage />
          </>
        ),
      },
    ],
  },
]);
