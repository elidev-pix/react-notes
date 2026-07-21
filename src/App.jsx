import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home"
import Notes from "./notes.jsx"
import SignIn from "./SignIn.jsx"
import SignUp from "./SignUp.jsx"

const router = createBrowserRouter([
  {path: "/", element: <Home />},
  {path: "/notes", element: <Notes />},
  {path: "/signin", element: <SignIn />},
  {path: "/signup", element: <SignUp />}
]);

export default function App(){
  return <RouterProvider router={router}/>
}

