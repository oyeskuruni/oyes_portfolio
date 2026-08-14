import { Link } from "react-router";

const NotFound = () => {
    return (
        <section className="flex min-h-screen items-center justify-center px-6">
            <div className="text-center">
                <p className="text-8xl font-black text-primary">
                    404
                </p>

                <h1 className="mt-5 text-4xl font-bold">
                    Page Not Found
                </h1>

                <p className="mt-4 text-base-content/60">
                    The page you're looking for doesn't exist.
                </p>

                <Link
                    to="/"
                    className="btn btn-primary mt-8 rounded-full"
                >
                    Back Home
                </Link>
            </div>
        </section>
    );
};

export default NotFound;