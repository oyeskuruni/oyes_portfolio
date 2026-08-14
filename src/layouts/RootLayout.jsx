import { Outlet, ScrollRestoration } from "react-router";
import Navbar from './../components/navbar/Navbar';
import Footer from './../components/footer/Footer';
import FloatingChatButton from "../components/FloatingChatButton/FloatingChatButton";
import ScrollToTop from "../components/ScrollToTop/ScrollToTop";

const RootLayout = () => {
    return (
        <div className="min-h-screen bg-base-100 text-base-content">
            <Navbar />
            <main>
                <Outlet />
            </main>
            <FloatingChatButton />
            <ScrollToTop />
            <Footer />
            <ScrollRestoration />
        </div>
    );
};

export default RootLayout;