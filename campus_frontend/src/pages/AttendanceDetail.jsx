import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";

function AttendanceDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [attendance, setAttendance] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchAttendance();

    }, []);

    const fetchAttendance = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/attendance/${id}/`,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setAttendance(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to load attendance."

            );

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                    <h5 className="mt-3">

                        Loading Attendance...

                    </h5>

                </div>

            </Layout>

        );

    }

    if (error) {

        return (

            <Layout>

                <div className="alert alert-danger">

                    {error}

                </div>

            </Layout>

        );

    }

    return (

        <Layout>

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-lg-8">

                        <div className="card shadow">

                            <div className="card-header bg-primary text-white">

                                <h4 className="mb-0">

                                    Attendance Details

                                </h4>

                            </div>

                            <div className="card-body">

                                <table className="table table-bordered">

                                    <tbody>

                                        <tr>

                                            <th width="35%">

                                                Student

                                            </th>

                                            <td>

                                                {attendance.student_name ||

                                                attendance.student}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Admission Number

                                            </th>

                                            <td>

                                                {attendance.admission_number || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Department

                                            </th>

                                            <td>

                                                {attendance.department || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Semester

                                            </th>

                                            <td>

                                                {attendance.semester || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Attendance Date

                                            </th>

                                            <td>

                                                {attendance.date}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Status

                                            </th>

                                            <td>

                                                {

                                                    attendance.status === "PRESENT" ?

                                                    <span className="badge bg-success">

                                                        Present

                                                    </span>

                                                    :

                                                    attendance.status === "ABSENT" ?

                                                    <span className="badge bg-danger">

                                                        Absent

                                                    </span>

                                                    :

                                                    <span className="badge bg-warning text-dark">

                                                        Leave

                                                    </span>

                                                }

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Recorded By

                                            </th>

                                            <td>

                                                {attendance.recorded_by || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Created At

                                            </th>

                                            <td>

                                                {attendance.created_at || "-"}

                                            </td>

                                        </tr>

                                    </tbody>

                                </table>

                                <div className="d-flex justify-content-between mt-4">

                                    <button

                                        className="btn btn-secondary"

                                        onClick={() =>

                                            navigate("/attendance")

                                        }

                                    >

                                        Back

                                    </button>

                                    {

                                        role !== "STUDENT" &&

                                        <Link

                                            to={`/attendance/edit/${attendance.id}`}

                                            className="btn btn-warning"

                                        >

                                            Edit Attendance

                                        </Link>

                                    }

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default AttendanceDetail;