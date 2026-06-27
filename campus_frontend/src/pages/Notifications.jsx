import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Notifications() {

    const role = localStorage.getItem("role");

    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [priorityFilter, setPriorityFilter] = useState("");

    const [recipientFilter, setRecipientFilter] = useState("");

    const [summary, setSummary] = useState({

        total: 0,

        unread: 0,

        high: 0

    });

    useEffect(() => {

        fetchNotifications();

    }, []);

    const fetchNotifications = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/notifications/",

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            if (role === "ADMIN") {

                setNotifications(response.data);

                setSummary({

                    total: response.data.length,

                    unread: response.data.filter(

                        item => !item.is_read

                    ).length,

                    high: response.data.filter(

                        item => item.priority === "HIGH"

                    ).length

                });

            }

            else {

                setNotifications(

                    response.data.notifications || []

                );

                setSummary(

                    response.data.summary ||

                    {

                        total: 0,

                        unread: 0,

                        high: 0

                    }

                );

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const markAsRead = async (id) => {

        try {

            await axios.put(

                `http://127.0.0.1:8000/api/notifications/read/${id}/`,

                {},

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchNotifications();

        }

        catch (error) {

            console.log(error);

        }

    };

    const deleteNotification = async (id) => {

        if (!window.confirm("Delete notification?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/notifications/delete/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchNotifications();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredNotifications = notifications.filter((item) => {

        const matchesSearch =

            item.title?.toLowerCase().includes(search.toLowerCase()) ||

            item.message?.toLowerCase().includes(search.toLowerCase());

        const matchesPriority =

            priorityFilter === "" ||

            item.priority === priorityFilter;

        const matchesRecipient =

            recipientFilter === "" ||

            item.recipient_role === recipientFilter;

        return (

            matchesSearch &&

            matchesPriority &&

            matchesRecipient

        );

    });

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                    <h5 className="mt-3">

                        Loading Notifications...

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

                        Notifications

                    </h2>

                    <p className="text-muted">

                        Manage Campus Notifications

                    </p>

                </div>

                {

                    role === "ADMIN" &&

                    (

                        <Link

                            to="/notifications/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-bell-fill me-2"></i>

                            Send Notification

                        </Link>

                    )

                }

            </div>

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Total Notifications</h6>

                            <h2 className="text-primary">

                                {summary.total}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>Unread</h6>

                            <h2 className="text-danger">

                                {summary.unread}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h6>High Priority</h6>

                            <h2 className="text-warning">

                                {summary.high}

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

                                placeholder="Search Notification..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                        <div className="col-md-3">

                            <select

                                className="form-select"

                                value={priorityFilter}

                                onChange={(e) =>

                                    setPriorityFilter(e.target.value)

                                }

                            >

                                <option value="">

                                    All Priorities

                                </option>

                                <option value="HIGH">

                                    High

                                </option>

                                <option value="MEDIUM">

                                    Medium

                                </option>

                                <option value="LOW">

                                    Low

                                </option>

                            </select>

                        </div>

                        {

                            role === "ADMIN" &&

                            <div className="col-md-3">

                                <select

                                    className="form-select"

                                    value={recipientFilter}

                                    onChange={(e) =>

                                        setRecipientFilter(e.target.value)

                                    }

                                >

                                    <option value="">

                                        All Recipients

                                    </option>

                                    <option value="ADMIN">

                                        Admin

                                    </option>

                                    <option value="STAFF">

                                        Staff

                                    </option>

                                    <option value="STUDENT">

                                        Student

                                    </option>

                                </select>

                            </div>

                        }

                    </div>

                   <div className="table-responsive">

    <table className="table table-hover align-middle">

        <thead className="table-dark">

            <tr>

                <th>Sl No</th>

                <th>Title</th>

                <th>Message</th>

                <th>Priority</th>

                <th>Recipient</th>

                <th>Sent On</th>

                <th>Status</th>

                <th width="260">

                    Actions

                </th>

            </tr>

        </thead>

        <tbody>

            {

                filteredNotifications.length === 0 ?

                (

                    <tr>

                        <td

                            colSpan="8"

                            className="text-center py-4"

                        >

                            No Notifications Found

                        </td>

                    </tr>

                )

                :

                (

                    filteredNotifications.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                <strong>

                                    {item.title}

                                </strong>

                            </td>

                            <td>

                                {item.message}

                            </td>

                            <td>

                                {

                                    item.priority === "HIGH"

                                    ?

                                    <span className="badge bg-danger">

                                        High

                                    </span>

                                    :

                                    item.priority === "MEDIUM"

                                    ?

                                    <span className="badge bg-warning text-dark">

                                        Medium

                                    </span>

                                    :

                                    <span className="badge bg-success">

                                        Low

                                    </span>

                                }

                            </td>

                            <td>

                                {item.recipient_role}

                            </td>

                            <td>

                                {item.created_at}

                            </td>

                            <td>

                                {

                                    item.is_read

                                    ?

                                    <span className="badge bg-success">

                                        Read

                                    </span>

                                    :

                                    <span className="badge bg-secondary">

                                        Unread

                                    </span>

                                }

                            </td>

                            <td>

                                <Link

                                    to={`/notifications/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role !== "ADMIN" &&

                                    !item.is_read &&

                                    (

                                        <button

                                            className="btn btn-success btn-sm me-2"

                                            onClick={() =>

                                                markAsRead(item.id)

                                            }

                                        >

                                            <i className="bi bi-check-circle"></i>

                                        </button>

                                    )

                                }

                                <button

                                    className="btn btn-danger btn-sm"

                                    onClick={() =>

                                        deleteNotification(item.id)

                                    }

                                >

                                    <i className="bi bi-trash"></i>

                                </button>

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

export default Notifications;