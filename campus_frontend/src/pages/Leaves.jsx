import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Leaves() {

    const role = localStorage.getItem("role");

    const [leaves, setLeaves] = useState([]);

    const [summary, setSummary] = useState({

        pending: 0,

        approved: 0,

        rejected: 0

    });

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    useEffect(() => {

        fetchLeaves();

    }, []);

    const fetchLeaves = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/leaves/",

                {

                    headers: {

                        Authorization: `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            if (role === "STUDENT") {

                setLeaves(response.data.leaves || []);

                setSummary(

                    response.data.summary || {

                        pending: 0,

                        approved: 0,

                        rejected: 0

                    }

                );

            }

            else {

                setLeaves(response.data);

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteLeave = async (id) => {

        if (!window.confirm("Delete this leave request?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/leaves/delete/${id}/`,

                {

                    headers: {

                        Authorization: `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchLeaves();

        }

        catch (error) {

            console.log(error);

        }

    };

    const approveLeave = async (id) => {

    try {

        await axios.put(

            `http://127.0.0.1:8000/api/leaves/approve/${id}/`,

            {},

            {

                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                }

            }

        );

        fetchLeaves();

    }

    catch (error) {

        console.log(error);

    }

};

const rejectLeave = async (id) => {

    try {

        await axios.put(

            `http://127.0.0.1:8000/api/leaves/reject/${id}/`,

            {},

            {

                headers: {

                    Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                }

            }

        );

        fetchLeaves();

    }

    catch (error) {

        console.log(error);

    }

};

    const filteredLeaves = leaves.filter((item) => {

        const matchesSearch =

            item.student_name?.toLowerCase().includes(search.toLowerCase()) ||

            item.reason?.toLowerCase().includes(search.toLowerCase());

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

                        Loading Leave Requests...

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

                        Leave Management

                    </h2>

                    <p className="text-muted">

                        Manage Student Leave Requests

                    </p>

                </div>

                {

                    role === "STUDENT" && (

                        <Link

                            to="/leaves/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            Apply Leave

                        </Link>

                    )

                }

            </div>

            {

                role === "STUDENT" && (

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

                                        Approved

                                    </h6>

                                    <h2 className="text-success">

                                        {summary.approved}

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

                                placeholder="Search Student or Reason..."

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

                                <option value="APPROVED">

                                    Approved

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

                <th>Reason</th>

                <th>From</th>

                <th>To</th>

                <th>Days</th>

                <th>Status</th>

                <th>Applied On</th>

                <th width="220">

                    Actions

                </th>

            </tr>

        </thead>

        <tbody>

            {

                filteredLeaves.length === 0 ?

                (

                    <tr>

                        <td

                            colSpan="9"

                            className="text-center py-4"

                        >

                            No Leave Requests Found

                        </td>

                    </tr>

                )

                :

                (

                    filteredLeaves.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                {item.student_name}

                            </td>

                            <td>

                                {item.reason}

                            </td>

                            <td>

                                {item.from_date}

                            </td>

                            <td>

                                {item.to_date}

                            </td>

                            <td>

                                {item.total_days}

                            </td>

                            <td>

                                {

                                    item.status === "APPROVED" ?

                                    (

                                        <span className="badge bg-success">

                                            APPROVED

                                        </span>

                                    )

                                    :

                                    item.status === "REJECTED" ?

                                    (

                                        <span className="badge bg-danger">

                                            REJECTED

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-warning text-dark">

                                            PENDING

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                {item.created_at}

                            </td>

                            <td>

                                <Link

                                    to={`/leaves/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role !== "STUDENT" &&

                                    item.status === "PENDING" &&

                                    (

                                        <>

                                            <button

                                                className="btn btn-success btn-sm me-2"

                                                onClick={() => approveLeave(item.id)}

                                            >

                                                <i className="bi bi-check-circle"></i>

                                            </button>

                                            <button

                                                className="btn btn-danger btn-sm me-2"

                                                onClick={() => rejectLeave(item.id)}

                                            >

                                                <i className="bi bi-x-circle"></i>

                                            </button>

                                        </>

                                    )

                                }

                                {

                                    role === "STUDENT" &&

                                    item.status === "PENDING" &&

                                    (

                                        <button

                                            className="btn btn-outline-danger btn-sm"

                                            onClick={() => deleteLeave(item.id)}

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

export default Leaves;