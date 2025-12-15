import { useRef } from "react";
import "./article.css"; 
import { useNavigate } from "react-router";

const Article = () => {
    const textarea = useRef(null);
    const navigate = useNavigate();
    
    const saveToLocalStorage = () => {
        const article = textarea.current.value;

        localStorage.setItem("article", article);
    };

    const goHome = () => {
        navigate("/");
    }

    return (
        <section className="article-section">
            <h1>Write Your Article</h1>
            <textarea ref={textarea} rows="30" cols="40"></textarea>

            <div>
                <button onClick={saveToLocalStorage}>Save</button>
                <button onClick={goHome}>Home</button>
            </div>
        </section>
    )
}

export { Article };