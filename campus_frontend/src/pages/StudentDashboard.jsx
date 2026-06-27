import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";

function StudentDashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/student-dashboard/",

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

                Welcome, {dashboard?.name}

            </h2>

            <p className="text-muted">

                Student Dashboard

            </p>

            <div className="row g-4 mt-2">

                <div className="col-md-3">

                    <DashboardCard
                        title="Attendance"
                        value={`${dashboard?.attendance || 0}%`}
                        icon="bi bi-calendar-check-fill"
                        color="#198754"
                    />

                </div>

                <div className="col-md-3">

                    <DashboardCard
                        title="Leaves"
                        value={dashboard?.leave_count || 0}
                        icon="bi bi-file-earmark-fill"
                        color="#ffc107"
                    />

                </div>

                <div className="col-md-3">

                    <DashboardCard
                        title="Complaints"
                        value={dashboard?.complaint_count || 0}
                        icon="bi bi-exclamation-circle-fill"
                        color="#dc3545"
                    />

                </div>

                <div className="col-md-3">

                    <DashboardCard
                        title="Events"
                        value={dashboard?.events || 0}
                        icon="bi bi-calendar-event-fill"
                        color="#6f42c1"
                    />

                </div>

            </div>

            <div className="row mt-5">

                <div className="col-lg-6">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h5 className="mb-0">

                                Student Details

                            </h5>

                        </div>

                        <div className="card-body">

                            <p>

                                <strong>Name :</strong> {dashboard?.name}

                            </p>

                            <p>

                                <strong>Department :</strong> {dashboard?.department}

                            </p>

                            <p>

                                <strong>Semester :</strong> {dashboard?.semester}

                            </p>

                            <p>

                                <strong>Room :</strong> {dashboard?.room}

                            </p>

                        </div>

                    </div>

                </div>

                <div className="col-lg-6">

                    <div className="card shadow">

                        <div className="card-header bg-success text-white">

                            <h5 className="mb-0">

                                Notices

                            </h5>

                        </div>

                        <div className="card-body">

                            <h2>{dashboard?.notices}</h2>

                            <p>Total Notices Available</p>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default StudentDashboard;