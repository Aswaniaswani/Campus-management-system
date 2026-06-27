import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

function NotificationUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        user: "",

        message: "",

        is_read: false

    });

    useEffect(() => {

        fetchUsers();

        fetchNotification();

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

    const fetchNotification = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/notifications/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setFormData({

                user: response.data.user,

                message: response.data.message,

                is_read: response.data.is_read

            });

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Notification"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({

            ...formData,

            [name]:

                type === "checkbox"

                    ? checked

                    : value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSaving(true);

        setMessage("");

        setError("");

        try {

            await axios.put(

                `http://127.0.0.1:8000/api/notifications/update/${id}/`,

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Notification Updated Successfully"

            );

            setTimeout(() => {

                navigate("/notifications");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Update Notification"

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

                        Loading Notification...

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

                                    Update Notification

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

        className="form-check-input"

        type="checkbox"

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

<div className="alert alert-warning">

    <strong>Update Guidelines</strong>

    <ul className="mb-0 mt-2">

        <li>

            Changing the recipient will send this notification to a different user.

        </li>

        <li>

            Updating the message replaces the existing notification text.

        </li>

        <li>

            Marking as <strong>Read</strong> removes it from the user's unread notifications.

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

        className="btn btn-warning"

        disabled={saving}

    >

        {

            saving

                ?

                "Updating..."

                :

                "Update Notification"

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

export default NotificationUpdate;
                                