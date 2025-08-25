import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";

import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import NotesList from "../features/notes/NoteList";
import NoteEditor from "../features/notes/NoteEditor";
import Profile from "../features/notes/profile/Profile";
import ProtectedRoute from "../features/auth/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <ProtectedRoute><NotesList/></ProtectedRoute> },
      { path: "/notes/new", element: <ProtectedRoute><NoteEditor/></ProtectedRoute> },
      { path: "/notes/:id", element: <ProtectedRoute><NoteEditor/></ProtectedRoute> },
      { path: "/profile", element: <ProtectedRoute><Profile/></ProtectedRoute> },
      { path: "/login", element: <Login/> },
      { path: "/register", element: <Register/> },
    ],
  },
]);

export default function AppRouter() { return <RouterProvider router={router} />; }
