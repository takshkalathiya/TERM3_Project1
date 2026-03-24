import './App.css'
import {RouterProvider, createHashRouter} from "react-router-dom";
import Dashboard from "./pages/Dashboard";

const router = createHashRouter([
  {
    path : "/",
    element : <Dashboard />
  }
]);
function App() {
  return <RouterProvider router={router} />;
}

export default App;