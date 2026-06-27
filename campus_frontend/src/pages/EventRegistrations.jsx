import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function EventRegistrations() {

    const role = localStorage.getItem("role");

    const [registrations, setRegistrations] = useState([]);

    const [filteredRegistrations, setFilteredRegistrations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    useEffect(() => {

        fetchRegistrations();

    }, []);

    useEffect(() => {

        let data = [...registrations];

        if (search) {

            data = data.filter(item =>

                item.student_name
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||

                item.event_title
                    .toLowerCase()
                    .includes(search.toLowerCase())

            );

        }

        if (statusFilter) {

            data = data.filter(

                item => item.status === statusFilter

            );

        }

        setFilteredRegistrations(data);

    }, [search, statusFilter, registrations]);

    const fetchRegistrations = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/event-registrations/",

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setRegistrations(response.data);

            setFilteredRegistrations(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Event Registrations"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const deleteRegistration = async (id) => {

        if (!window.confirm(

            "Delete this Registration?"

        ))

            return;

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/event-registrations/delete/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Registration Deleted Successfully"

            );

            fetchRegistrations();

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Delete Registration"

            );

        }

    };

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>

                            Event Registrations

                        </h2>

                        <p className="text-muted">

                            Manage Student Event Registrations

                        </p>

                    </div>

                    <Link

                        to="/event-registrations/create"

                        className="btn btn-primary"

                    >

                        <i className="bi bi-plus-circle me-2"></i>

                        Register Event

                    </Link>

                </div>

                {

                    message &&

                    <div className="alert alert-success">

                        {message}

                    </div>

                }

                {

                    error &&

                    <div className="alert alert-danger">

                        {error}

                    </div>

                }

                <div className="row mb-4">

                    <div className="col-md-3">

                        <div className="card bg-primary text-white shadow">

                            <div className="card-body">

                                <h6>Total</h6>

                                <h2>{registrations.length}</h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card bg-success text-white shadow">

                            <div className="card-body">

                                <h6>Approved</h6>

                                <h2>

                                    {

                                        registrations.filter(

                                            r => r.status === "APPROVED"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card bg-warning text-dark shadow">

                            <div className="card-body">

                                <h6>Pending</h6>

                                <h2>

                                    {

                                        registrations.filter(

                                            r => r.status === "PENDING"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card bg-danger text-white shadow">

                            <div className="card-body">

                                <h6>Rejected</h6>

                                <h2>

                                    {

                                        registrations.filter(

                                            r => r.status === "REJECTED"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <input

                                    type="text"

                                    className="form-control"

                                    placeholder="Search Student or Event..."

                                    value={search}

                                    onChange={(e) =>

                                        setSearch(e.target.value)

                                    }

                                />

                            </div>

                            <div className="col-md-6">

                                <select

                                    className="form-select"

                                    value={statusFilter}

                                    onChange={(e) =>

                                        setStatusFilter(e.target.value)

                                    }

                                >

                                    <option value="">

                                        All Status

                                    </option>

                                    <option value="PENDING">

                                        PENDING

                                    </option>

                                    <option value="APPROVED">

                                        APPROVED

                                    </option>

                                    <option value="REJECTED">

                                        REJECTED

                                    </option>

                                    <option value="CANCELLED">

                                        CANCELLED

                                    </option>

                                </select>

                            </div>

                        </div>
                        {
    loading ?

    <div className="text-center py-5">

        <div className="spinner-border text-primary"></div>

        <p className="mt-3">

            Loading Event Registrations...

        </p>

    </div>

    :

    <div className="table-responsive">

        <table className="table table-hover align-middle">

            <thead className="table-dark">

                <tr>

                    <th>#</th>

                    <th>Student</th>

                    <th>Event</th>

                    <th>Registered At</th>

                    <th>Status</th>

                    <th className="text-center">

                        Actions

                    </th>

                </tr>

            </thead>

            <tbody>

                {

                    filteredRegistrations.length > 0 ?

                    filteredRegistrations.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                <strong>

                                    {item.student_name}

                                </strong>

                            </td>

                            <td>

                                {item.event_title}

                            </td>

                            <td>

                                {

                                    new Date(

                                        item.registered_at

                                    ).toLocaleString()

                                }

                            </td>

                            <td>

                                {

                                    item.status === "APPROVED"

                                    ?

                                    <span className="badge bg-success">

                                        APPROVED

                                    </span>

                                    :

                                    item.status === "PENDING"

                                    ?

                                    <span className="badge bg-warning text-dark">

                                        PENDING

                                    </span>

                                    :

                                    item.status === "REJECTED"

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

                            <td className="text-center">

                                <Link

                                    to={`/event-registrations/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role === "ADMIN" &&

                                    <>

                                        <Link

                                            to={`/event-registrations/edit/${item.id}`}

                                            className="btn btn-warning btn-sm me-2"

                                        >

                                            <i className="bi bi-pencil-square"></i>

                                        </Link>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() =>

                                                deleteRegistration(item.id)

                                            }

                                        >

                                            <i className="bi bi-trash"></i>

                                        </button>

                                    </>

                                }

                            </td>

                        </tr>

                    ))

                    :

                    <tr>

                        <td

                            colSpan="6"

                            className="text-center py-4"

                        >

                            <h5 className="text-muted">

                                No Event Registrations Found

                            </h5>

                        </td>

                    </tr>

                }

            </tbody>

        </table>

    </div>

}

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default EventRegistrations;