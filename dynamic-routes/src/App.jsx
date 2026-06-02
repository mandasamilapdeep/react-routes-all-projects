import { RouterProvider, createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/user/:id",
    element: <Profile />
  }
]);
function App() {
  return(
    <RouterProvider router={router} />
  )
}
export default App;