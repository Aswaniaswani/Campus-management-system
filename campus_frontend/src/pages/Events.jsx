import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Events() {

    const role = localStorage.getItem("role");

    const [events, setEvents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [categoryFilter, setCategoryFilter] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const [summary, setSummary] = useState({

        upcoming: 0,

        completed: 0,

        registered: 0

    });

    useEffect(() => {

        fetchEvents();

    }, []);

    const fetchEvents = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/events/",

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            if (role === "STUDENT") {

                setEvents(response.data.events || []);

                setSummary(

                    response.data.summary ||

                    {

                        upcoming: 0,

                        completed: 0,

                        registered: 0

                    }

                );

            }

            else {

                setEvents(response.data);

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const registerEvent = async (id) => {

        try {

            await axios.post(

                `http://127.0.0.1:8000/api/event/register/${id}/`,

                {},

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchEvents();

        }

        catch (error) {

            console.log(error);

        }

    };

    const cancelRegistration = async (id) => {

        if (!window.confirm("Cancel registration?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/event/cancel/${id}/`,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchEvents();

        }

        catch (error) {

            console.log(error);

        }

    };

    const deleteEvent = async (id) => {

        if (!window.confirm("Delete this event?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/events/delete/${id}/`,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchEvents();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredEvents = events.filter((item) => {

        const matchesSearch =

            item.title?.toLowerCase().includes(search.toLowerCase()) ||

            item.venue?.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =

            categoryFilter === "" ||

            item.category === categoryFilter;

        const matchesStatus =

            statusFilter === "" ||

            item.event_status === statusFilter;

        return (

            matchesSearch &&

            matchesCategory &&

            matchesStatus

        );

    });

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                    <h5 className="mt-3">

                        Loading Events...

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

                        Event Management

                    </h2>

                    <p className="text-muted">

                        Manage College Events & Registrations

                    </p>

                </div>

                {

                    role === "ADMIN" &&

                    (

                        <Link

                            to="/events/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            Create Event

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

                                        Upcoming Events

                                    </h6>

                                    <h2 className="text-primary">

                                        {summary.upcoming}

                                    </h2>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Registered

                                    </h6>

                                    <h2 className="text-success">

                                        {summary.registered}

                                    </h2>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Completed

                                    </h6>

                                    <h2 className="text-secondary">

                                        {summary.completed}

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

                                placeholder="Search Event..."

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

                                <option value="">All Categories</option>

                                <option value="TECHNICAL">Technical</option>

                                <option value="CULTURAL">Cultural</option>

                                <option value="SPORTS">Sports</option>

                                <option value="SEMINAR">Seminar</option>

                                <option value="WORKSHOP">Workshop</option>

                            </select>

                        </div>

                        <div className="col-md-3">

                            <select

                                className="form-select"

                                value={statusFilter}

                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }

                            >

                                <option value="">All Events</option>

                                <option value="UPCOMING">Upcoming</option>

                                <option value="COMPLETED">Completed</option>

                            </select>

                        </div>

                    </div>

                    <div className="table-responsive">

    <table className="table table-hover align-middle">

        <thead className="table-dark">

            <tr>

                <th>Poster</th>

                <th>Event</th>

                <th>Category</th>

                <th>Date</th>

                <th>Time</th>

                <th>Venue</th>

                <th>Seats</th>

                <th>Registered</th>

                <th>Status</th>

                <th width="260">

                    Actions

                </th>

            </tr>

        </thead>

        <tbody>

            {

                filteredEvents.length === 0 ?

                (

                    <tr>

                        <td

                            colSpan="10"

                            className="text-center py-4"

                        >

                            No Events Found

                        </td>

                    </tr>

                )

                :

                (

                    filteredEvents.map((item) => (

                        <tr key={item.id}>

                            <td>

                                {

                                    item.poster ?

                                    (

                                        <img

                                            src={item.poster}

                                            alt={item.title}

                                            width="70"

                                            height="70"

                                            className="rounded"

                                            style={{

                                                objectFit: "cover"

                                            }}

                                        />

                                    )

                                    :

                                    (

                                        <img

                                            src="https://via.placeholder.com/70"

                                            alt="Poster"

                                            className="rounded"

                                        />

                                    )

                                }

                            </td>

                            <td>

                                <div>

                                    <strong>

                                        {item.title}

                                    </strong>

                                    <br />

                                    <small className="text-muted">

                                        {item.description}

                                    </small>

                                </div>

                            </td>

                            <td>

                                <span className="badge bg-primary">

                                    {item.category}

                                </span>

                            </td>

                            <td>

                                {item.event_date}

                            </td>

                            <td>

                                {item.event_time}

                            </td>

                            <td>

                                {item.venue}

                            </td>

                            <td>

                                {item.available_seats}

                            </td>

                            <td>

                                {item.registration_count}

                            </td>

                            <td>

                                {

                                    item.event_status === "UPCOMING" ?

                                    (

                                        <span className="badge bg-success">

                                            Upcoming

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-secondary">

                                            Completed

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                <Link

                                    to={`/events/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role === "ADMIN" &&

                                    (

                                        <>

                                            <Link

                                                to={`/events/edit/${item.id}`}

                                                className="btn btn-warning btn-sm me-2"

                                            >

                                                <i className="bi bi-pencil"></i>

                                            </Link>

                                            <button

                                                className="btn btn-danger btn-sm"

                                                onClick={() =>

                                                    deleteEvent(item.id)

                                                }

                                            >

                                                <i className="bi bi-trash"></i>

                                            </button>

                                        </>

                                    )

                                }

                                {

                                    role === "STUDENT" &&

                                    item.event_status === "UPCOMING" &&

                                    (

                                        item.is_registered ?

                                        (

                                            <button

                                                className="btn btn-outline-danger btn-sm"

                                                onClick={() =>

                                                    cancelRegistration(item.id)

                                                }

                                            >

                                                Cancel

                                            </button>

                                        )

                                        :

                                        (

                                            <button

                                                className="btn btn-success btn-sm"

                                                onClick={() =>

                                                    registerEvent(item.id)

                                                }

                                            >

                                                Register

                                            </button>

                                        )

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

export default Events;

