import { Outlet, ScrollRestoration } from "react-router";
import Navbar from './../components/navbar/Navbar';
import Footer from './../components/footer/Footer';
import FloatingChatButton from "../components/FloatingChatButton/FloatingChatButton";

const RootLayout = () => {
    return (
        <div className="min-h-screen bg-base-100 text-base-content">

            <Navbar />

            <main>
                <Outlet />
            </main>
            <FloatingChatButton />

            <Footer />

            <ScrollRestoration />
        </div>
    );
};

export default RootLayout;