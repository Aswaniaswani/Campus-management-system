import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";

function LeaveDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [leave, setLeave] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchLeave();

    }, []);

    const fetchLeave = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/leaves/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setLeave(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to load leave details."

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

                        Loading Leave Details...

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

                                    Leave Details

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

                                                {leave.student_name || leave.student}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Admission Number

                                            </th>

                                            <td>

                                                {leave.admission_number || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Department

                                            </th>

                                            <td>

                                                {leave.department || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Semester

                                            </th>

                                            <td>

                                                {leave.semester || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                From Date

                                            </th>

                                            <td>

                                                {leave.from_date}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                To Date

                                            </th>

                                            <td>

                                                {leave.to_date}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Reason

                                            </th>

                                            <td>

                                                {leave.reason}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Status

                                            </th>

                                            <td>

                                                {

                                                    leave.status === "APPROVED" ?

                                                    <span className="badge bg-success">

                                                        Approved

                                                    </span>

                                                    :

                                                    leave.status === "REJECTED" ?

                                                    <span className="badge bg-danger">

                                                        Rejected

                                                    </span>

                                                    :

                                                    <span className="badge bg-warning text-dark">

                                                        Pending

                                                    </span>

                                                }

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Approved By

                                            </th>

                                            <td>

                                                {leave.approved_by || "-"}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Created At

                                            </th>

                                            <td>

                                                {leave.created_at || "-"}

                                            </td>

                                        </tr>

                                    </tbody>

                                </table>

                                <div className="d-flex justify-content-between mt-4">

                                    <button

                                        className="btn btn-secondary"

                                        onClick={() =>

                                            navigate("/leaves")

                                        }

                                    >

                                        Back

                                    </button>

                                    {

                                        role !== "STUDENT" &&

                                        <Link

                                            to={`/leaves/edit/${leave.id}`}

                                            className="btn btn-warning"

                                        >

                                            Edit Leave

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

export default LeaveDetail;