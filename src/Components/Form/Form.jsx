import { useContext } from "react";
import "./form.css";
import { UserContext } from "../../Context/UserContext";
import { useNavigate } from "react-router";
import { Header } from "../Header/Header";

const Form = () => {
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const name = e.target[0].value;

        if (!name.trim()) {
            return;
        }
        
        const newUser = {
            name: name,
            id: new Date().getTime().toString()
        };

        setUser(newUser);
        navigate(`/user/${newUser.id}`);
    };

    return (
        <>
            <Header />
            <section className="form-section">
                <h1>Sign In</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="username">Username: </label>
                    <input type="text" placeholder="Please enter your username" id="username" />
                    <button>Sign in</button>
                </form>
            </section>
        </>
    );
};

export { Form };