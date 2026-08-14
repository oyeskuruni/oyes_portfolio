import { Outlet, ScrollRestoration } from "react-router";
import Navbar from './../components/navbar/Navbar';
import Footer from './../components/footer/Footer';

const RootLayout = () => {
    return (
        <div className="min-h-screen bg-base-100 text-base-content">

            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />

            <ScrollRestoration />
        </div>
    );
};

export default RootLayout;