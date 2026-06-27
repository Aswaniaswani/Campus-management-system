import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

function EventRegistrationUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [events, setEvents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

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

        fetchRegistration();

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

            setEvents(response.data);

        }

        catch {

            setError("Unable to Load Events");

        }

    };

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

            setFormData({

                student: response.data.student,

                event: response.data.event,

                status: response.data.status

            });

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

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSaving(true);

        setMessage("");

        setError("");

        try {

            await axios.put(

                `http://127.0.0.1:8000/api/event-registrations/update/${id}/`,

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Registration Updated Successfully"

            );

            setTimeout(() => {

                navigate("/event-registrations");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Update Registration"

            );

        }

        finally {

            setSaving(false);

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

    return (

        <Layout>

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-lg-8">

                        <div className="card shadow">

                            <div className="card-header bg-warning">

                                <h4 className="mb-0">

                                    Update Event Registration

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

                    {event.title} ({event.date})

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

<div className="alert alert-warning">

    <strong>Administrator Actions</strong>

    <ul className="mb-0 mt-2">

        <li>

            APPROVED registrations count toward the event capacity.

        </li>

        <li>

            REJECTED registrations cannot attend the event.

        </li>

        <li>

            CANCELLED registrations free up a seat.

        </li>

        <li>

            The backend validates duplicate registrations and event capacity automatically.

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

        className="btn btn-warning"

        disabled={saving}

    >

        {

            saving

                ?

                "Updating..."

                :

                "Update Registration"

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

export default EventRegistrationUpdate;