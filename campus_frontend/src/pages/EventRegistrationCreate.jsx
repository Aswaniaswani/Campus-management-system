import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function EventRegistrationCreate() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [events, setEvents] = useState([]);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        student: "",

        event: "",

        status: "PENDING"

    });

    useEffect(() => {

        fetchStudents();

        fetchEvents();

    }, []);

    const fetchStudents = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/students/",

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setStudents(response.data);

        }

        catch {

            setError("Unable to Load Students");

        }

    };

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

            setEvents(

                response.data.filter(

                    event => event.status === "UPCOMING"

                )

            );

        }

        catch {

            setError("Unable to Load Events");

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setMessage("");

        setError("");

        try {

            await axios.post(

                "http://127.0.0.1:8000/api/event-registrations/create/",

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Event Registration Created Successfully"

            );

            setTimeout(() => {

                navigate("/event-registrations");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Register for Event"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <Layout>

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-lg-8">

                        <div className="card shadow">

                            <div className="card-header bg-primary text-white">

                                <h4 className="mb-0">

                                    Register for Event

                                </h4>

                            </div>

                            <div className="card-body">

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

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">

    <label className="form-label">

        Student

    </label>

    <select

        className="form-select"

        name="student"

        value={formData.student}

        onChange={handleChange}

        required

    >

        <option value="">

            Select Student

        </option>

        {

            students.map(student => (

                <option

                    key={student.id}

                    value={student.id}

                >

                    {student.name} ({student.admission_number})

                </option>

            ))

        }

    </select>

</div>

<div className="mb-3">

    <label className="form-label">

        Event

    </label>

    <select

        className="form-select"

        name="event"

        value={formData.event}

        onChange={handleChange}

        required

    >

        <option value="">

            Select Event

        </option>

        {

            events.map(event => (

                <option

                    key={event.id}

                    value={event.id}

                >

                    {event.title}

                    {" - "}

                    {event.date}

                    {" ("}

                    {event.capacity}

                    {" Seats)"}

                </option>

            ))

        }

    </select>

</div>

<div className="mb-3">

    <label className="form-label">

        Registration Status

    </label>

    <select

        className="form-select"

        name="status"

        value={formData.status}

        onChange={handleChange}

    >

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

<div className="alert alert-info">

    <strong>Registration Rules</strong>

    <ul className="mb-0 mt-2">

        <li>

            A student can register only once for an event.

        </li>

        <li>

            Only UPCOMING events are available.

        </li>

        <li>

            Registration is blocked when event capacity is reached.

        </li>

        <li>

            Event approval is managed by the administrator.

        </li>

    </ul>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/event-registrations")}

    >

        Cancel

    </button>

    <button

        type="submit"

        className="btn btn-primary"

        disabled={loading}

    >

        {

            loading

            ?

            "Registering..."

            :

            "Register Event"

        }

    </button>

</div>

</form>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default EventRegistrationCreate;