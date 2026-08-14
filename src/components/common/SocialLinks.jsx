import { useNavigate } from "react-router-dom";

const SocialLinks = ({ target, children, className = "" }) => {
    const navigate = useNavigate();

    const handleClick = (event) => {
        event.preventDefault();

        if (window.location.pathname !== "/") {
            navigate("/");

            setTimeout(() => {
                document
                    .getElementById(target)
                    ?.scrollIntoView({
                        behavior: "smooth",
                    });
            }, 100);
        } else {
            document
                .getElementById(target)
                ?.scrollIntoView({
                    behavior: "smooth",
                });
        }
    };

    return (
        <a
            href={`/#${target}`}
            onClick={handleClick}
            className={className}
        >
            {children}
        </a>
    );
};

export default SocialLinks;