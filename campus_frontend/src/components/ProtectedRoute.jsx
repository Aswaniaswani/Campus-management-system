import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const token = localStorage.getItem("access");
    const userRole = localStorage.getItem("role");

    if (!token) {
        return <Navigate to="/" />;
    }

    if (role && userRole !== role) {

    if (userRole === "ADMIN") {
        return <Navigate to="/admin-dashboard" />;
    }

    if (userRole === "STAFF") {
        return <Navigate to="/staff-dashboard" />;
    }

    return <Navigate to="/student-dashboard" />;
}

    return children;
}

export default ProtectedRoute;