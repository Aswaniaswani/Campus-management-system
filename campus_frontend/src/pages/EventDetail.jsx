import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";

function EventDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [event, setEvent] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchEvent();

    }, []);

    const fetchEvent = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/events/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setEvent(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Event"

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

                        Loading Event...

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

                            Event Details

                        </h4>

                    </div>

                    <div className="card-body">
                        <div className="text-center mb-4">

    <div
        className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center shadow"
        style={{
            width: "120px",
            height: "120px",
            fontSize: "42px",
            fontWeight: "bold"
        }}
    >

        <i className="bi bi-calendar-event"></i>

    </div>

    <h3 className="mt-3">

        {event.title}

    </h3>

</div>

<table className="table table-bordered">

    <tbody>

        <tr>

            <th width="35%">

                Event Title

            </th>

            <td>

                {event.title}

            </td>

        </tr>

        <tr>

            <th>

                Description

            </th>

            <td>

                {event.description}

            </td>

        </tr>

        <tr>

            <th>

                Category

            </th>

            <td>

                {event.category}

            </td>

        </tr>

        <tr>

            <th>

                Event Date

            </th>

            <td>

                {

                    new Date(event.date).toLocaleDateString()

                }

            </td>

        </tr>

        <tr>

            <th>

                Capacity

            </th>

            <td>

                {event.capacity}

            </td>

        </tr>

        <tr>

            <th>

                Status

            </th>

            <td>

                {

                    event.status === "UPCOMING"

                    ?

                    <span className="badge bg-primary">

                        UPCOMING

                    </span>

                    :

                    event.status === "ONGOING"

                    ?

                    <span className="badge bg-success">

                        ONGOING

                    </span>

                    :

                    <span className="badge bg-secondary">

                        COMPLETED

                    </span>

                }

            </td>

        </tr>

        {

            event.created_at &&

            <tr>

                <th>

                    Created At

                </th>

                <td>

                    {

                        new Date(

                            event.created_at

                        ).toLocaleString()

                    }

                </td>

            </tr>

        }

        {

            event.updated_at &&

            <tr>

                <th>

                    Updated At

                </th>

                <td>

                    {

                        new Date(

                            event.updated_at

                        ).toLocaleString()

                    }

                </td>

            </tr>

        }

    </tbody>

</table>

<div className="d-flex justify-content-between mt-4">

    <button

        className="btn btn-secondary"

        onClick={() => navigate("/events")}

    >

        Back

    </button>

    {

        role === "ADMIN" &&

        <Link

            to={`/events/edit/${event.id}`}

            className="btn btn-warning"

        >

            <i className="bi bi-pencil-square me-2"></i>

            Edit Event

        </Link>

    }

</div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default EventDetail;
                  