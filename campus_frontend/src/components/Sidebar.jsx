import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {

    const location = useLocation();
    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const logout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("role");

        navigate("/");

    };

    const menuStyle = (path) => ({

        backgroundColor:
            location.pathname === path
                ? "#0d6efd"
                : "transparent",

        color:
            "#fff",

        padding:
            "12px 18px",

        display:
            "block",

        borderRadius:
            "8px",

        marginBottom:
            "8px",

        textDecoration: "none", 

        transition:
            "0.3s",
        

    });

    return (

        <div
            style={{
                width: "250px",
                height: "100vh",
                background: "#1f2937",
                color: "#fff",
                padding: "20px",
                overflowY: "auto"
            }}
        >

            <h3
                className="text-center mb-4 fw-bold"
                style={{
                    color: "#38bdf8"
                }}
            >
                CampusMS
            </h3>

            <hr
                style={{
                    borderColor: "#475569"
                }}
            />

            <Link
                to={
                    role === "ADMIN"
                        ? "/admin-dashboard"
                        : role === "STAFF"
                        ? "/staff-dashboard"
                        : "/student-dashboard"
                }
                style={menuStyle(
                    role === "ADMIN"
                        ? "/admin-dashboard"
                        : role === "STAFF"
                        ? "/staff-dashboard"
                        : "/student-dashboard"
                )}
            >
                <i className="bi bi-speedometer2 me-2"></i>
                Dashboard
            </Link>

            {/* ADMIN MENU */}

            {role === "ADMIN" && (

                <>

                    <Link
                        to="/students"
                        style={menuStyle("/students")}
                    >
                        <i className="bi bi-mortarboard me-2"></i>
                        Students
                    </Link>

                    <Link
                        to="/staff"
                        style={menuStyle("/staff")}
                    >
                        <i className="bi bi-people me-2"></i>
                        Staff
                    </Link>

                    <Link
                        to="/rooms"
                        style={menuStyle("/rooms")}
                    >
                        <i className="bi bi-building me-2"></i>
                        Rooms
                    </Link>

                    <Link
                        to="/allocations"
                        style={menuStyle("/allocations")}
                    >
                        <i className="bi bi-house-door me-2"></i>
                        Hostel Allocation
                    </Link>

                    <Link
                        to="/events"
                        style={menuStyle("/events")}
                    >
                        <i className="bi bi-calendar-event me-2"></i>
                        Events
                    </Link>

                    <Link
                        to="/attendance"
                        style={menuStyle("/attendance")}
                    >
                        <i className="bi bi-calendar-check me-2"></i>
                        Attendance
                    </Link>

                    <Link
                        to="/leaves"
                        style={menuStyle("/leaves")}
                    >
                        <i className="bi bi-file-earmark-text me-2"></i>
                        Leaves
                    </Link>

                    <Link
                        to="/complaints"
                        style={menuStyle("/complaints")}
                    >
                        <i className="bi bi-exclamation-circle me-2"></i>
                        Complaints
                    </Link>

                    <Link
                        to="/notices"
                        style={menuStyle("/notices")}
                    >
                        <i className="bi bi-megaphone me-2"></i>
                        Notices
                    </Link>

                    <Link
                        to="/notifications"
                        style={menuStyle("/notifications")}
                    >
                        <i className="bi bi-bell me-2"></i>
                        Notifications
                    </Link>

                    <Link
                        to="/activity-logs"
                        style={menuStyle("/activity-logs")}
                    >
                        <i className="bi bi-clock-history me-2"></i>
                        Activity Logs
                    </Link>

                    <Link
                        to="/reports"
    
                        style={menuStyle("/reports")}> 

                        <i className="bi bi-file-earmark-bar-graph me-2"></i>
                            Reports

                    </Link>

                    <Link
                        to="/search"
                        style={menuStyle("/search")}
                    >
                        <i className="bi bi-search me-2"></i>
                        Search
                    </Link>

                </>

            )}

            {/* STAFF MENU */}

            {role === "STAFF" && (

                <>

                    <Link
                        to="/attendance"
                        style={menuStyle("/attendance")}
                    >
                        <i className="bi bi-calendar-check me-2"></i>
                        Attendance
                    </Link>

                    <Link
                        to="/leaves"
                        style={menuStyle("/leaves")}
                    >
                        <i className="bi bi-file-earmark-text me-2"></i>
                        Leaves
                    </Link>

                    <Link
                        to="/events"
                        style={menuStyle("/events")}
                    >
                        <i className="bi bi-calendar-event me-2"></i>
                        Events
                    </Link>

                    <Link
                        to="/complaints"
                        style={menuStyle("/complaints")}
                    >
                        <i className="bi bi-exclamation-circle me-2"></i>
                        Complaints
                    </Link>

                </>

            )}

            {/* STUDENT MENU */}

            {role === "STUDENT" && (

                <>

                    <Link
                        to="/attendance"
                        style={menuStyle("/attendance")}
                    >
                        <i className="bi bi-calendar-check me-2"></i>
                        My Attendance
                    </Link>

                    <Link
                        to="/leaves"
                        style={menuStyle("/leaves")}
                    >
                        <i className="bi bi-file-earmark-text me-2"></i>
                        My Leaves
                    </Link>

                    <Link
                        to="/complaints"
                        style={menuStyle("/complaints")}
                    >
                        <i className="bi bi-exclamation-circle me-2"></i>
                        My Complaints
                    </Link>

                    <Link
                        to="/events"
                        style={menuStyle("/events")}
                    >
                        <i className="bi bi-calendar-event me-2"></i>
                        Events
                    </Link>

                    <Link
                        to="/notifications"
                        style={menuStyle("/notifications")}
                    >
                        <i className="bi bi-bell me-2"></i>
                        Notifications
                    </Link>

                </>

            )}

            <button
                onClick={logout}
                className="btn btn-danger w-100 mt-4"
            >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
            </button>

        </div>

    );
}

export default Sidebar;