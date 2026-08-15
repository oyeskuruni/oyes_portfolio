import { createBrowserRouter } from "react-router";
import RootLayout from './../layouts/RootLayout';
import Home from "../Pages/Home/Home";
import PortfolioPage from "../Pages/Portfolio/PortfolioPage";
import ContactPage from "../Pages/Contact/ContactPage";
import NotFound from "../Pages/NotFound";
import About from "../../src/components/Home/About";

import Skills from "../components/Home/Skills";
import Services from "../components/Home/Services";
import Blog from "../components/Home/Blog";
import Privacy from "../Pages/PrivacyPolicy/Privacy";
import TermsConditon from "../Pages/Terms_Conditon/TermsConditon";
// import Reviews from "../Pages/Reviews/Reviews";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "about",
                element: <About />,
            },
            {
                path: "services",
                element: <Services />,
            },
            {
                path: "portfolio",
                element: <PortfolioPage />,
            },
            {
                path: "skills",
                element: <Skills />,
            },
            {
                path: "contact",
                element: <ContactPage />,
            },
            {
                path: "blog",
                element: <Blog />,
            },
            {
                path: "privacy-policy",
                element: <Privacy />,
            },
            {
                path: "terms",
                element: <TermsConditon />,
            },
            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
]);