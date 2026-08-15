import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [open, setOpen] = useState(false);

    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Portfolio", path: "/portfolio" },
        { name: "Skills", path: "/skills" },
        { name: "Blog", path: "/blog" },
    ];

    return (
        <header
            className="sticky top-0 left-0 z-50 w-full transition-all duration-300 bg-base-100/90 backdrop-blur-md border-b border-base-300"
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link to="/" className="text-2xl font-heading">
                    Oyes<span className="text-primary">Kuruni</span>
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `font-medium transition hover:text-primary ${isActive
                                    ? "text-primary underline underline-offset-4 decoration-2"
                                    : ""
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <ThemeToggle />

                    <Link to="/contact" className="btn btn-primary rounded-full">
                        Contact Me
                    </Link>
                </nav>

                <div className="flex items-center gap-3 md:hidden">
                    <ThemeToggle />

                    <button
                        onClick={() => setOpen(!open)}
                        className="btn btn-ghost btn-square"
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="border-t border-base-300 bg-base-100 px-6 py-6 md:hidden">
                    <nav className="flex flex-col gap-5">
                        {links.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `font-medium transition hover:text-primary ${isActive
                                        ? "text-primary underline underline-offset-4 decoration-2"
                                        : ""
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <a
                            href="https://wa.me/8801749392608"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className="btn btn-primary rounded-full w-full"
                        >
                            Contact Me
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;