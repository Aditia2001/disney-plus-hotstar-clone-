import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./components/layout";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Movies from "./pages/Movies";
import TVSeries from "./pages/TVSeries";
import TVSeriesDetail from "./pages/TVSeriesDetail";
import MovieDetail from "./pages/MovieDetail";
import Login from "./pages/Login";
import "./firebase/index.tsx";
import SignUp from "./pages/SignUp/index.tsx";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "/tv/:id",
        element: <TVSeriesDetail />,
      },
      {
        path: "/movie/:id",
        element: <MovieDetail />,
      },
      {
        path: "/movies",
        element: <Movies />,
      },
      {
        path: "/tvseries",
        element: <TVSeries />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;

  {
    /* <Home /> */
  }
}

export default App;
