import { Link } from "react-router-dom"
import axios from "axios"
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
    const navigate = useNavigate();
    const [isActive, setIsActive] = useState(false);

    const Logout = async () => {
        try {
            await axios.delete('http://localhost:5000/logout');
            navigate("/");
        } catch (error) {
            console.error(error);
        }
    }

    const toggleMenu = () => {
        setIsActive(!isActive);
    }

    return (
        <nav className="navbar is-light" role="navigation" aria-label="main navigation">
            <div className="container">
                <div className="navbar-brand">
                    <Link
                        to="/dashboard"
                        className="navbar-item"
                    >
                        <strong> Logo</strong>
                    </Link>

                    <button
                        className={`navbar-burger burger ${isActive ? 'is-active' : ''}`}
                        aria-label="menu"
                        aria-expanded="false"
                        data-target="navbarBasicExample"
                        onClick={toggleMenu}
                    >
                        <span aria-hidden="true"></span>
                        <span aria-hidden="true"></span>
                        <span aria-hidden="true"></span>
                    </button>
                </div>

                <div
                    id="navbarBasicExample"
                    className={`navbar-menu ${isActive ? 'is-active' : ''}`}
                >
                    <div className="navbar-start">
                        <Link
                            to="/dashboard"
                            className="navbar-item"
                            onClick={() => setIsActive(false)}
                        >
                            Home
                        </Link>
                    </div>

                    <div className="navbar-end">
                        <div className="navbar-item">
                            <div className="buttons">
                                <button
                                    onClick={() => {
                                        Logout();
                                        setIsActive(false);
                                    }}
                                    className="button is-success"
                                >
                                    Log Out
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar