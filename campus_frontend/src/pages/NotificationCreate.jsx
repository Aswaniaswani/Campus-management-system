import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function NotificationCreate() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        user: "",

        message: "",

        is_read: false

    });

    useEffect(() => {

        fetchUsers();

    }, []);

    const fetchUsers = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/users/",

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setUsers(response.data);

        }

        catch {

            setError("Unable to Load Users");

        }

    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({

            ...formData,

            [name]: type === "checkbox" ? checked : value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setMessage("");

        setError("");

        try {

            await axios.post(

                "http://127.0.0.1:8000/api/notifications/create/",

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Notification Created Successfully"

            );

            setTimeout(() => {

                navigate("/notifications");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Create Notification"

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

                                    Create Notification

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

        User

    </label>

    <select

        className="form-select"

        name="user"

        value={formData.user}

        onChange={handleChange}

        required

    >

        <option value="">

            Select User

        </option>

        {

            users.map(user => (

                <option

                    key={user.id}

                    value={user.id}

                >

                    {user.username}

                </option>

            ))

        }

    </select>

</div>

<div className="mb-3">

    <label className="form-label">

        Notification Message

    </label>

    <textarea

        className="form-control"

        rows="5"

        name="message"

        value={formData.message}

        onChange={handleChange}

        placeholder="Enter Notification Message"

        required

    ></textarea>

</div>

<div className="form-check mb-3">

    <input

        type="checkbox"

        className="form-check-input"

        id="is_read"

        name="is_read"

        checked={formData.is_read}

        onChange={handleChange}

    />

    <label

        className="form-check-label"

        htmlFor="is_read"

    >

        Mark as Read

    </label>

</div>

<div className="alert alert-info">

    <strong>Notification Guidelines</strong>

    <ul className="mb-0 mt-2">

        <li>

            Notifications are delivered to the selected user.

        </li>

        <li>

            Unread notifications appear in the user's notification list.

        </li>

        <li>

            Marking a notification as read will hide unread indicators.

        </li>

    </ul>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/notifications")}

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

                "Creating..."

                :

                "Create Notification"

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

export default NotificationCreate;
                                