import { createBrowserRouter } from "react-router-dom";

import { RootLayout } from "@/Components/layout/RootLayout";
import { HomePage } from "@/pages/HomePage";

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
    ],
  },
]);
