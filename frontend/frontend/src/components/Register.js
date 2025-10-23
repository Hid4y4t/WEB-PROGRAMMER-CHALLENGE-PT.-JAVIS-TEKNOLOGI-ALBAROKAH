import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confPassword, setConfPassword] = useState('');
    const [msg, setMsg] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfPassword, setShowConfPassword] = useState(false);
    const navigate = useNavigate();

    const Register = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        try {
            await axios.post('http://localhost:5000/register', {
                name,
                email,
                password,
                confPassword
            });
            navigate("/");
        } catch (error) {
            if (error.response){
                setMsg(error.response.data.msg);
                setShowModal(true);
            }
        } finally {
            setIsLoading(false);
        }
    }

    const closeModal = () => {
        setShowModal(false);
        setMsg('');
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    const toggleConfPasswordVisibility = () => {
        setShowConfPassword(!showConfPassword);
    }

    return (
        <section className="hero is-fullheight has-background-light">
            <div className="hero-body">
                <div className="container">
                    <div className="columns is-centered is-mobile">
                        <div className="column is-four-fifths-mobile is-three-fifths-tablet is-two-fifths-desktop">
                            
                            <div className="has-text-centered mb-6">
                                <h1 className="title is-3 has-text-primary mb-3">
                                    Create Account
                                </h1>
                                <p className="subtitle is-6 has-text-grey">
                                    Sign up to get started
                                </p>
                            </div>

                            
                            <div className="box p-4-mobile p-5-tablet has-background-white has-shadow">
                                <form onSubmit={Register}>
                                    <div className="field">
                                        <label className="label has-text-weight-normal">Full Name</label>
                                        <div className="control">
                                            <input 
                                                type="text" 
                                                className="input is-medium-mobile" 
                                                placeholder="Your full name" 
                                                value={name} 
                                                onChange={(e) => setName(e.target.value)} 
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="field">
                                        <label className="label has-text-weight-normal">Email</label>
                                        <div className="control">
                                            <input 
                                                type="email" 
                                                className="input is-medium-mobile" 
                                                placeholder="your@email.com" 
                                                value={email} 
                                                onChange={(e) => setEmail(e.target.value)} 
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="field">
                                        <label className="label has-text-weight-normal">Password</label>
                                        <div className="control has-icons-right">
                                            <input 
                                                type={showPassword ? "text" : "password"}
                                                className="input is-medium-mobile" 
                                                placeholder="••••••••" 
                                                value={password} 
                                                onChange={(e) => setPassword(e.target.value)} 
                                                required
                                            />
                                            <span 
                                                className="icon is-right is-clickable" 
                                                onClick={togglePasswordVisibility}
                                                style={{ cursor: 'pointer', pointerEvents: 'auto' }}
                                            >
                                                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="field">
                                        <label className="label has-text-weight-normal">Confirm Password</label>
                                        <div className="control has-icons-right">
                                            <input 
                                                type={showConfPassword ? "text" : "password"}
                                                className="input is-medium-mobile" 
                                                placeholder="••••••••" 
                                                value={confPassword} 
                                                onChange={(e) => setConfPassword(e.target.value)} 
                                                required
                                            />
                                            <span 
                                                className="icon is-right is-clickable" 
                                                onClick={toggleConfPasswordVisibility}
                                                style={{ cursor: 'pointer', pointerEvents: 'auto' }}
                                            >
                                                <i className={`fas ${showConfPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="field mt-5">
                                        <button 
                                            className={`button is-primary is-medium is-fullwidth ${isLoading ? 'is-loading' : ''}`}
                                            disabled={isLoading}
                                        >
                                            {isLoading ? 'Creating Account...' : 'Create Account'}
                                        </button>
                                    </div>

                                    <div className="has-text-centered mt-4">
                                        <p className="is-size-7 has-text-grey">
                                            Already have an account?{' '}
                                            <Link to="/" className="has-text-primary has-text-weight-medium">
                                                Sign in here
                                            </Link>
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

           
            <div className={`modal ${showModal ? 'is-active' : ''}`}>
                <div className="modal-background" onClick={closeModal}></div>
                <div className="modal-content">
                    <div className="box m-3 has-background-white">
                        <div className="content has-text-centered">
                            
                            <div className="mb-4">
                                <span className="icon is-large has-text-danger">
                                    <i className="fas fa-exclamation-circle fa-2x"></i>
                                </span>
                            </div>
                            
                           
                            <h4 className="title is-5 has-text-grey-dark mb-3">
                                Registration Failed
                            </h4>
                            <p className="subtitle is-6 has-text-grey mb-4">
                                {msg}
                            </p>
                            
                          
                            <div className="buttons is-centered are-small is-flex-mobile">
                                <button 
                                    className="button is-danger is-light"
                                    onClick={closeModal}
                                >
                                    <span className="icon is-small">
                                        <i className="fas fa-times"></i>
                                    </span>
                                    <span>Close</span>
                                </button>
                                <button 
                                    className="button is-primary is-light"
                                    onClick={() => {
                                        closeModal();
                                        setName('');
                                        setEmail('');
                                        setPassword('');
                                        setConfPassword('');
                                    }}
                                >
                                    <span className="icon is-small">
                                        <i className="fas fa-redo"></i>
                                    </span>
                                    <span>Try Again</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <button 
                    className="modal-close is-large" 
                    aria-label="close"
                    onClick={closeModal}
                ></button>
            </div>
        </section>
    )
}

export default Register;