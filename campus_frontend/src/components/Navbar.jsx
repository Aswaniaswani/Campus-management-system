import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Navbar() {

    const navigate = useNavigate();

    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("access");

    const [search, setSearch] = useState("");

    const [notifications, setNotifications] = useState([]);

    const [loadingNotifications, setLoadingNotifications] =
        useState(false);

    useEffect(() => {

    fetchNotifications();

    const interval = setInterval(() => {

        fetchNotifications();

    }, 30000);

    return () => clearInterval(interval);

}, []);

    const fetchNotifications = async () => {

        setLoadingNotifications(true);

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/notification/",

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            setNotifications(response.data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoadingNotifications(false);

        }

    };

    const unreadCount = notifications.filter(

        item => item.is_read === false

    ).length;

    const handleSearch = () => {

        if (!search.trim()) return;

        navigate(`/search?q=${search}`);

    };

    const logout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("role");
        localStorage.removeItem("username");

        navigate("/");

    };

    const markAsRead = async (id) => {

        try {

            await axios.put(

                `http://127.0.0.1:8000/api/notification/read/${id}/`,

                {},

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            fetchNotifications();

        }

        catch (error) {

            console.log(error);

        }

    };
        return (

        <nav
            className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4"
            style={{
                height: "72px",
                position: "sticky",
                top: 0,
                zIndex: 1000
            }}
        >

            <div className="container-fluid">

                {/* Logo */}

                <div
                    className="navbar-brand fw-bold text-primary"
                    style={{
                        cursor: "pointer",
                        fontSize: "24px"
                    }}
                    onClick={() => {

                        if (role === "ADMIN")
                            navigate("/admin-dashboard");

                        else if (role === "STAFF")
                            navigate("/staff-dashboard");

                        else
                            navigate("/student-dashboard");

                    }}
                >

                    <i className="bi bi-mortarboard-fill me-2"></i>

                    Campus Management

                </div>

                {/* Search */}

                <div
                    className="input-group mx-auto"
                    style={{
                        maxWidth: "420px"
                    }}
                >

                    <input

                        type="text"

                        className="form-control"

                        placeholder="Search Students, Staff, Rooms, Events..."

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }

                        onKeyDown={(e) => {

                            if (e.key === "Enter") {

                                handleSearch();

                            }

                        }}

                    />

                    <button

                        className="btn btn-primary"

                        onClick={handleSearch}

                    >

                        <i className="bi bi-search"></i>

                    </button>

                </div>

                {/* Right Side */}

                <div className="d-flex align-items-center ms-auto">

                    {/* Notification */}

                    <div className="dropdown me-3">

                        <button

                            className="btn btn-light position-relative"

                            data-bs-toggle="dropdown"

                        >

                            <i
                                className="bi bi-bell-fill"
                                style={{
                                    fontSize: "22px"
                                }}
                            ></i>

                            {

                                unreadCount > 0 &&

                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                >

                                    {unreadCount}

                                </span>

                            }

                        </button>

                        <ul
                            className="dropdown-menu dropdown-menu-end shadow"
                            style={{
                                width: "350px",
                                maxHeight: "420px",
                                overflowY: "auto"
                            }}
                        >

                            <li
                                className="dropdown-header fw-bold"
                            >

                                Notifications

                            </li>

                            <li>

                                <hr className="dropdown-divider" />

                            </li>

                            {

                                loadingNotifications ?

                                    <li
                                        className="text-center py-3"
                                    >

                                        Loading...

                                    </li>

                                    :

                                    notifications.length > 0 ?

                                        notifications.map((item) => (

                                            <li
                                                key={item.id}
                                            >

                                                <button

                                                    className={`dropdown-item ${item.is_read ? "" : "fw-bold"}`}

                                                    onClick={() =>
                                                        markAsRead(item.id)
                                                    }

                                                >

                                                    <div>

                                                        {item.title}

                                                    </div>

                                                    <small
                                                        className="text-muted"
                                                    >

                                                        {item.message}

                                                    </small>

                                                </button>

                                            </li>

                                        ))

                                        :

                                        <li
                                            className="text-center py-3"
                                        >

                                            No Notifications

                                        </li>

                            }

                            <li>

                                <hr className="dropdown-divider" />

                            </li>

                            <li>

                                <button

                                    className="dropdown-item text-center text-primary"

                                    onClick={() =>
                                        navigate("/notification")
                                    }

                                >

                                    View All Notifications

                                </button>

                            </li>

                        </ul>

                    </div>

                    {/* Profile */}

                    <div className="dropdown">

                        <button

                            className="btn btn-light dropdown-toggle d-flex align-items-center"

                            data-bs-toggle="dropdown"

                        >

                            <div

                                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"

                                style={{
                                    width: "42px",
                                    height: "42px",
                                    fontWeight: "bold"
                                }}

                            >

                                {

                                    username ?

                                    username.charAt(0).toUpperCase()

                                    :

                                    "U"

                                }

                            </div>

                            <div className="text-start">

                                <div className="fw-bold">

                                    {username}

                                </div>

                                <small className="text-muted">

                                    {role}

                                </small>

                            </div>

                        </button>

                        <ul
                            className="dropdown-menu dropdown-menu-end shadow"
                        >

                            <li>

                                <button

                                    className="dropdown-item"

                                    onClick={() =>
                                        navigate("/profile")
                                    }

                                >

                                    <i className="bi bi-person me-2"></i>

                                    Profile

                                </button>

                            </li>

                            <li>

                                <button

                                    className="dropdown-item"

                                    onClick={() =>
                                        navigate("/activity-logs")
                                    }

                                >

                                    <i className="bi bi-clock-history me-2"></i>

                                    Activity Logs

                                </button>

                            </li>

                            <li>

                                <button

                                    className="dropdown-item"

                                    onClick={() =>
                                        navigate("/reports")
                                    }

                                >

                                    <i className="bi bi-file-earmark-text me-2"></i>

                                    Reports

                                </button>

                            </li>

                            <li>

                                <button

                                    className="dropdown-item"

                                    onClick={() =>
                                        navigate("/settings")
                                    }

                                >

                                    <i className="bi bi-gear me-2"></i>

                                    Settings

                                </button>

                            </li>

                            <li>

                                <hr className="dropdown-divider" />

                            </li>

                            <li>

                                <button

                                    className="dropdown-item text-danger"

                                    onClick={logout}

                                >

                                    <i className="bi bi-box-arrow-right me-2"></i>

                                    Logout

                                </button>

                            </li>

                        </ul>

                    </div>

                </div>

            </div>

        </nav>
            );

}

export default Navbar;
