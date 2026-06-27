import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Complaints() {

    const role = localStorage.getItem("role");

    const [complaints, setComplaints] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const [summary, setSummary] = useState({

        pending: 0,

        resolved: 0,

        rejected: 0

    });

    useEffect(() => {

        fetchComplaints();

    }, []);

    const fetchComplaints = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/complaints/",

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            if (role === "STUDENT") {

                setComplaints(response.data.complaints || []);

                setSummary(

                    response.data.summary ||

                    {

                        pending: 0,

                        resolved: 0,

                        rejected: 0

                    }

                );

            }

            else {

                setComplaints(response.data);

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteComplaint = async (id) => {

        if (!window.confirm("Delete this complaint?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/complaints/delete/${id}/`,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchComplaints();

        }

        catch (error) {

            console.log(error);

        }

    };

    const resolveComplaint = async (id) => {

        try {

            await axios.put(

                `http://127.0.0.1:8000/api/complaints/resolve/${id}/`,

                {},

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchComplaints();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredComplaints = complaints.filter((item) => {

        const matchesSearch =

            item.student_name?.toLowerCase().includes(search.toLowerCase()) ||

            item.subject?.toLowerCase().includes(search.toLowerCase()) ||

            item.category?.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =

            statusFilter === "" ||

            item.status === statusFilter;

        return matchesSearch && matchesStatus;

    });

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                    <h5 className="mt-3">

                        Loading Complaints...

                    </h5>

                </div>

            </Layout>

        );

    }

    return (

        <Layout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Complaint Management

                    </h2>

                    <p className="text-muted">

                        Manage Hostel & Campus Complaints

                    </p>

                </div>

                {

                    role === "STUDENT" &&

                    (

                        <Link

                            to="/complaints/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            New Complaint

                        </Link>

                    )

                }

            </div>

            {

                role === "STUDENT" &&

                (

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Pending

                                    </h6>

                                    <h2 className="text-warning">

                                        {summary.pending}

                                    </h2>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Resolved

                                    </h6>

                                    <h2 className="text-success">

                                        {summary.resolved}

                                    </h2>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Rejected

                                    </h6>

                                    <h2 className="text-danger">

                                        {summary.rejected}

                                    </h2>

                                </div>

                            </div>

                        </div>

                    </div>

                )

            }

            <div className="card shadow">

                <div className="card-body">

                    <div className="row mb-3">

                        <div className="col-md-4">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search Complaint..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                        <div className="col-md-3">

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

                                    Pending

                                </option>

                                <option value="IN_PROGRESS">

                                    In Progress

                                </option>

                                <option value="RESOLVED">

                                    Resolved

                                </option>

                                <option value="REJECTED">

                                    Rejected

                                </option>

                            </select>

                        </div>

                    </div>

                    <div className="table-responsive">

    <table className="table table-hover align-middle">

        <thead className="table-dark">

            <tr>

                <th>Sl No</th>

                <th>Student</th>

                <th>Subject</th>

                <th>Category</th>

                <th>Priority</th>

                <th>Status</th>

                <th>Assigned To</th>

                <th>Created</th>

                <th width="240">

                    Actions

                </th>

            </tr>

        </thead>

        <tbody>

            {

                filteredComplaints.length === 0 ?

                (

                    <tr>

                        <td

                            colSpan="9"

                            className="text-center py-4"

                        >

                            No Complaints Found

                        </td>

                    </tr>

                )

                :

                (

                    filteredComplaints.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                {item.student_name}

                            </td>

                            <td>

                                {item.subject}

                            </td>

                            <td>

                                {item.category}

                            </td>

                            <td>

                                {

                                    item.priority === "HIGH" ?

                                    (

                                        <span className="badge bg-danger">

                                            HIGH

                                        </span>

                                    )

                                    :

                                    item.priority === "MEDIUM" ?

                                    (

                                        <span className="badge bg-warning text-dark">

                                            MEDIUM

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-success">

                                            LOW

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                {

                                    item.status === "PENDING" ?

                                    (

                                        <span className="badge bg-warning text-dark">

                                            PENDING

                                        </span>

                                    )

                                    :

                                    item.status === "IN_PROGRESS" ?

                                    (

                                        <span className="badge bg-info">

                                            IN PROGRESS

                                        </span>

                                    )

                                    :

                                    item.status === "RESOLVED" ?

                                    (

                                        <span className="badge bg-success">

                                            RESOLVED

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-danger">

                                            REJECTED

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                {

                                    item.assigned_to ||

                                    "Not Assigned"

                                }

                            </td>

                            <td>

                                {item.created_at}

                            </td>

                            <td>

                                <Link

                                    to={`/complaints/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role !== "STUDENT" &&

                                    item.status !== "RESOLVED" &&

                                    (

                                        <button

                                            className="btn btn-success btn-sm me-2"

                                            onClick={() =>

                                                resolveComplaint(item.id)

                                            }

                                        >

                                            <i className="bi bi-check-circle"></i>

                                        </button>

                                    )

                                }

                                {

                                    (

                                        (role === "STUDENT" &&

                                        item.status === "PENDING")

                                        ||

                                        role === "ADMIN"

                                    ) &&

                                    (

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() =>

                                                deleteComplaint(item.id)

                                            }

                                        >

                                            <i className="bi bi-trash"></i>

                                        </button>

                                    )

                                }

                            </td>

                        </tr>

                    ))

                )

            }

        </tbody>

    </table>

</div>

</div>

</div>

</Layout>

);

}

export default Complaints;