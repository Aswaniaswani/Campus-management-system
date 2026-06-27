import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/admin-dashboard/",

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

            <h2 className="fw-bold mb-1">

                Welcome, {localStorage.getItem("username")}

            </h2>

            <p className="text-muted mb-4">

                Administrator Dashboard

            </p>

            <div className="row g-4">

                <div className="col-lg-3 col-md-6">

                    <DashboardCard
                        title="Students"
                        value={dashboard?.students || 0}
                        icon="bi bi-mortarboard-fill"
                        color="#0d6efd"
                        link="/students"
                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard
                        title="Staff"
                        value={dashboard?.staff || 0}
                        icon="bi bi-people-fill"
                        color="#198754"
                        link="/staff"
                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard
                        title="Rooms"
                        value={dashboard?.rooms || 0}
                        icon="bi bi-building-fill"
                        color="#fd7e14"
                        link="/rooms"
                    />

                </div>

                <div className="col-lg-3 col-md-6">

                    <DashboardCard
                        title="Events"
                        value={dashboard?.events || 0}
                        icon="bi bi-calendar-event-fill"
                        color="#6f42c1"
                        link="/events"
                    />

                </div>

            </div>

            <div className="row mt-4">

                <div className="col-lg-6">

                    <DashboardCard
                        title="Pending Complaints"
                        value={dashboard?.complaints || 0}
                        icon="bi bi-exclamation-circle-fill"
                        color="#dc3545"
                        link="/complaints"
                    />

                </div>

                <div className="col-lg-6">

                    <DashboardCard
                        title="Pending Leaves"
                        value={dashboard?.leaves || 0}
                        icon="bi bi-file-earmark-fill"
                        color="#ffc107"
                        link="/leaves"
                    />

                </div>

            </div>

            <div className="card shadow mt-5">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">

                        Recent Activities

                    </h5>

                </div>

                <div className="card-body">

                    <table className="table table-hover">

                        <thead>

                            <tr>

                                <th>User</th>

                                <th>Action</th>

                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                dashboard?.activities?.map((activity) => (

                                    <tr key={activity.id}>

                                        <td>{activity.user}</td>

                                        <td>{activity.action}</td>

                                        <td>{activity.created_at}</td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}

export default AdminDashboard;