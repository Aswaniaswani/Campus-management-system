import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/api/login/",
                formData
            );
            console.log(response.data);

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            localStorage.setItem(
                "username",
                response.data.username
            );

            if (response.data.role === "ADMIN") {

                navigate("/admin-dashboard");

            }

            else if (response.data.role === "STAFF") {

                navigate("/staff-dashboard");

            }

            else {

                navigate("/student-dashboard");

            }

        }

        catch (err) {

            setError(

                err.response?.data?.error ||

                "Login Failed"

            );

        }

    };

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#0d6efd,#6610f2)"
            }}
        >

            <div
                className="card shadow-lg border-0"
                style={{
                    width: "520px",
                    borderRadius: "20px"
                }}
            >

                <div className="card-body p-5">

                    <div className="text-center mb-4">

                        <i
                            className="bi bi-building"
                            style={{
                                fontSize: "60px",
                                color: "#0d6efd"
                            }}
                        ></i>

                        <h2
                            className="fw-bold mt-3"
                        >
                            Campus Management
                        </h2>

                        <p
                            className="text-muted"
                        >
                            Login to continue
                        </p>

                    </div>

                    {

                        error &&

                        <div className="alert alert-danger">

                            {error}

                        </div>

                    }

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="fw-semibold">

                                Username

                            </label>

                            <div className="input-group">

                                <span className="input-group-text">

                                    <i className="bi bi-person"></i>

                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Enter Username"
                                    required
                                />

                            </div>

                        </div>

                        <div className="mb-4">

                            <label className="fw-semibold">

                                Password

                            </label>

                            <div className="input-group">

                                <span className="input-group-text">

                                    <i className="bi bi-lock"></i>

                                </span>

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    className="form-control"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter Password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >

                                    <i
                                        className={
                                            showPassword
                                                ? "bi bi-eye-slash"
                                                : "bi bi-eye"
                                        }
                                    ></i>

                                </button>

                            </div>

                        </div>

                        <button
                            className="btn btn-primary w-100 fw-bold"
                            style={{
                                borderRadius: "10px",
                                height: "45px"
                            }}
                        >

                            <i className="bi bi-box-arrow-in-right me-2"></i>

                            Login

                        </button>

                    </form>

                    <hr className="my-4" />

                    <div className="text-center">

                        <p className="mb-2">

                            Don't have an account?

                        </p>

                        <Link
                            to="/register"
                            className="btn btn-success w-100"
                            style={{
                                borderRadius: "10px"
                            }}
                        >

                            <i className="bi bi-person-plus me-2"></i>

                            Register

                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;