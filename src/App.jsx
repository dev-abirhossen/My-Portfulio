import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import RootLayout from "./components/layout/RootLayout";
import HomeIndex from "./pages/home/HomeIndex";

const router = createBrowserRouter(createRoutesFromElements(
  <>
    <Route element={<RootLayout/>}>
      <Route path="/" element={<HomeIndex/>}/>
    </Route>
  </>
));
function App() {

  return <RouterProvider router={router} />;
}

export default App
