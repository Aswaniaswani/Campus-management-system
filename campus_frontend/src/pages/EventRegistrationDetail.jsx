import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";

function EventRegistrationDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [registration, setRegistration] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchRegistration();

    }, []);

    const fetchRegistration = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/event-registrations/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setRegistration(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Registration"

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

                        Loading Registration...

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

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h4 className="mb-0">

                            Event Registration Details

                        </h4>

                    </div>

                    <div className="card-body">
                        <div className="row">

    <div className="col-md-4 text-center">

        <div
            className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center shadow"
            style={{
                width: "120px",
                height: "120px",
                fontSize: "42px",
                fontWeight: "bold"
            }}
        >

            <i className="bi bi-person-check-fill"></i>

        </div>

        <h4 className="mt-3">

            {registration.student_name}

        </h4>

    </div>

    <div className="col-md-8">

        <table className="table table-bordered">

            <tbody>

                <tr>

                    <th width="35%">

                        Student

                    </th>

                    <td>

                        {registration.student_name}

                    </td>

                </tr>

                <tr>

                    <th>

                        Event

                    </th>

                    <td>

                        {registration.event_title}

                    </td>

                </tr>

                <tr>

                    <th>

                        Registered At

                    </th>

                    <td>

                        {

                            new Date(

                                registration.registered_at

                            ).toLocaleString()

                        }

                    </td>

                </tr>

                <tr>

                    <th>

                        Status

                    </th>

                    <td>

                        {

                            registration.status === "APPROVED"

                            ?

                            <span className="badge bg-success">

                                APPROVED

                            </span>

                            :

                            registration.status === "PENDING"

                            ?

                            <span className="badge bg-warning text-dark">

                                PENDING

                            </span>

                            :

                            registration.status === "REJECTED"

                            ?

                            <span className="badge bg-danger">

                                REJECTED

                            </span>

                            :

                            <span className="badge bg-secondary">

                                CANCELLED

                            </span>

                        }

                    </td>

                </tr>

                {

                    registration.created_at &&

                    <tr>

                        <th>

                            Created At

                        </th>

                        <td>

                            {

                                new Date(

                                    registration.created_at

                                ).toLocaleString()

                            }

                        </td>

                    </tr>

                }

                {

                    registration.updated_at &&

                    <tr>

                        <th>

                            Updated At

                        </th>

                        <td>

                            {

                                new Date(

                                    registration.updated_at

                                ).toLocaleString()

                            }

                        </td>

                    </tr>

                }

            </tbody>

        </table>

    </div>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        className="btn btn-secondary"

        onClick={() => navigate("/event-registrations")}

    >

        Back

    </button>

    {

        role === "ADMIN" &&

        <Link

            to={`/event-registrations/edit/${registration.id}`}

            className="btn btn-warning"

        >

            <i className="bi bi-pencil-square me-2"></i>

            Edit Registration

        </Link>

    }

</div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default EventRegistrationDetail;