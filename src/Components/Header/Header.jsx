import { useState } from "react";
import "./header.css";
import { useNavigate } from "react-router";

const Header = () => {
    const [buttonText, setButtonText] = useState("Article");
    const navigate = useNavigate();

    const goArticle = () => {
        navigate("/article");
    };

    return (
        <header>
            <nav>
                <p>User Login</p>
                <button onClick={goArticle}>{buttonText}</button>
            </nav>
        </header>
    )
};

export { Header };