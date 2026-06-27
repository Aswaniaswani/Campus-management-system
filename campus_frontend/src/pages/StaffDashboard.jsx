import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";

function StaffDashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/staff-dashboard/",

                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("access")}`
                    }
                }

            );

            setDashboard(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <Layout>

            <h2 className="fw-bold">

                Welcome, {localStorage.getItem("username")}

            </h2>

            <p className="text-muted mb-4">

                Staff Dashboard

            </p>

            <div className="row g-4">

                <div className="col-md-3">

                    <DashboardCard
                        title="Students"
                        value={dashboard?.students || 0}
                        icon="bi bi-mortarboard-fill"
                        color="#0d6efd"
                    />

                </div>

                <div className="col-md-3">

                    <DashboardCard
                        title="Attendance"
                        value={dashboard?.attendance || 0}
                        icon="bi bi-calendar-check-fill"
                        color="#198754"
                    />

                </div>

                <div className="col-md-3">

                    <DashboardCard
                        title="Pending Leaves"
                        value={dashboard?.pending_leaves || 0}
                        icon="bi bi-file-earmark-fill"
                        color="#ffc107"
                    />

                </div>

                <div className="col-md-3">

                    <DashboardCard
                        title="Complaints"
                        value={dashboard?.pending_complaints || 0}
                        icon="bi bi-exclamation-circle-fill"
                        color="#dc3545"
                    />

                </div>

            </div>

            <div className="mt-4">

                <DashboardCard
                    title="Upcoming Events"
                    value={dashboard?.events || 0}
                    icon="bi bi-calendar-event-fill"
                    color="#6f42c1"
                    link="/events"
                />

            </div>

        </Layout>

    );

}

export default StaffDashboard;