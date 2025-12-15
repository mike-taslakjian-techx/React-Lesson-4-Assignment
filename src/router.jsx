import { createBrowserRouter } from "react-router";
import { Form } from "./Components/Form/Form";
import { Dashboard } from "./Components/Dashboard/Dashboard";
import { Article } from "./Components/Article.jsx/Article";
import { ErrorPage } from "./Components/ErrorPage/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Form />
    },
    {
        path: "/user/:userId",
        element: <Dashboard />
    },
    {
        path: "/article",
        element: <Article />
    },
    {
        path: "*",
        element: <ErrorPage />
    }
]);

export { router };