import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Notices() {

    const role = localStorage.getItem("role");

    const [notices, setNotices] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [categoryFilter, setCategoryFilter] = useState("");

    const [pinnedFilter, setPinnedFilter] = useState("");

    const [summary, setSummary] = useState({

        total: 0,

        pinned: 0,

        active: 0

    });

    useEffect(() => {

        fetchNotices();

    }, []);

    const fetchNotices = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/notices/",

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            if (role === "STUDENT") {

                setNotices(response.data.notices || []);

                setSummary(

                    response.data.summary ||

                    {

                        total: 0,

                        pinned: 0,

                        active: 0

                    }

                );

            }

            else {

                setNotices(response.data);

                setSummary({

                    total: response.data.length,

                    pinned: response.data.filter(

                        notice => notice.is_pinned

                    ).length,

                    active: response.data.filter(

                        notice => notice.status === "ACTIVE"

                    ).length

                });

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteNotice = async (id) => {

        if (!window.confirm("Delete this notice?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/notices/delete/${id}/`,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchNotices();

        }

        catch (error) {

            console.log(error);

        }

    };

    const togglePin = async (id) => {

        try {

            await axios.put(

                `http://127.0.0.1:8000/api/notices/pin/${id}/`,

                {},

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchNotices();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredNotices = notices.filter((item) => {

        const matchesSearch =

            item.title?.toLowerCase().includes(search.toLowerCase()) ||

            item.description?.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =

            categoryFilter === "" ||

            item.category === categoryFilter;

        const matchesPinned =

            pinnedFilter === "" ||

            (pinnedFilter === "PINNED" && item.is_pinned) ||

            (pinnedFilter === "NORMAL" && !item.is_pinned);

        return (

            matchesSearch &&

            matchesCategory &&

            matchesPinned

        );

    });

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                    <h5 className="mt-3">

                        Loading Notices...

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

                        Notice Board

                    </h2>

                    <p className="text-muted">

                        Campus Announcements & Notifications

                    </p>

                </div>

                {

                    role === "ADMIN" &&

                    (

                        <Link

                            to="/notices/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            Create Notice

                        </Link>

                    )

                }

            </div>

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Total Notices</h6>

                            <h2 className="text-primary">

                                {summary.total}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Pinned Notices</h6>

                            <h2 className="text-warning">

                                {summary.pinned}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Active Notices</h6>

                            <h2 className="text-success">

                                {summary.active}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow">

                <div className="card-body">

                    <div className="row mb-3">

                        <div className="col-md-4">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search Notice..."

                                value={search}

                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }

                            />

                        </div>

                        <div className="col-md-3">

                            <select

                                className="form-select"

                                value={categoryFilter}

                                onChange={(e) =>
                                    setCategoryFilter(e.target.value)
                                }

                            >

                                <option value="">

                                    All Categories

                                </option>

                                <option value="GENERAL">

                                    General

                                </option>

                                <option value="ACADEMIC">

                                    Academic

                                </option>

                                <option value="HOSTEL">

                                    Hostel

                                </option>

                                <option value="EVENT">

                                    Event

                                </option>

                                <option value="EXAM">

                                    Exam

                                </option>

                            </select>

                        </div>

                        <div className="col-md-3">

                            <select

                                className="form-select"

                                value={pinnedFilter}

                                onChange={(e) =>
                                    setPinnedFilter(e.target.value)
                                }

                            >

                                <option value="">

                                    All Notices

                                </option>

                                <option value="PINNED">

                                    Pinned

                                </option>

                                <option value="NORMAL">

                                    Normal

                                </option>

                            </select>

                        </div>

                    </div>

                    <div className="table-responsive">

    <table className="table table-hover align-middle">

        <thead className="table-dark">

            <tr>

                <th>Sl No</th>

                <th>Title</th>

                <th>Category</th>

                <th>Status</th>

                <th>Pinned</th>

                <th>Published On</th>

                <th>Attachment</th>

                <th width="260">

                    Actions

                </th>

            </tr>

        </thead>

        <tbody>

            {

                filteredNotices.length === 0 ?

                (

                    <tr>

                        <td

                            colSpan="8"

                            className="text-center py-4"

                        >

                            No Notices Found

                        </td>

                    </tr>

                )

                :

                (

                    filteredNotices.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                <strong>

                                    {item.title}

                                </strong>

                                <br />

                                <small className="text-muted">

                                    {item.description}

                                </small>

                            </td>

                            <td>

                                <span className="badge bg-primary">

                                    {item.category}

                                </span>

                            </td>

                            <td>

                                {

                                    item.status === "ACTIVE"

                                    ?

                                    (

                                        <span className="badge bg-success">

                                            Active

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-secondary">

                                            Inactive

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                {

                                    item.is_pinned

                                    ?

                                    (

                                        <span className="badge bg-warning text-dark">

                                            📌 Pinned

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-light text-dark border">

                                            Normal

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                {item.created_at}

                            </td>

                            <td>

                                {

                                    item.attachment

                                    ?

                                    (

                                        <a

                                            href={item.attachment}

                                            target="_blank"

                                            rel="noreferrer"

                                            className="btn btn-outline-primary btn-sm"

                                        >

                                            <i className="bi bi-download me-1"></i>

                                            Download

                                        </a>

                                    )

                                    :

                                    (

                                        <span className="text-muted">

                                            No File

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                <Link

                                    to={`/notices/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role === "ADMIN" &&

                                    (

                                        <>

                                            <Link

                                                to={`/notices/edit/${item.id}`}

                                                className="btn btn-warning btn-sm me-2"

                                            >

                                                <i className="bi bi-pencil"></i>

                                            </Link>

                                            <button

                                                className="btn btn-secondary btn-sm me-2"

                                                onClick={() =>

                                                    togglePin(item.id)

                                                }

                                            >

                                                {

                                                    item.is_pinned ?

                                                    (

                                                        <i className="bi bi-pin-angle-fill"></i>

                                                    )

                                                    :

                                                    (

                                                        <i className="bi bi-pin-angle"></i>

                                                    )

                                                }

                                            </button>

                                            <button

                                                className="btn btn-danger btn-sm"

                                                onClick={() =>

                                                    deleteNotice(item.id)

                                                }

                                            >

                                                <i className="bi bi-trash"></i>

                                            </button>

                                        </>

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

export default Notices;