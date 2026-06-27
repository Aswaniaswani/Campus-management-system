import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

function NoticeUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        title: "",

        content: "",

        priority: "MEDIUM",

        expiry_date: ""

    });

    useEffect(() => {

        fetchNotice();

    }, []);

    const fetchNotice = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/notices/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setFormData({

                title: response.data.title,

                content: response.data.content,

                priority: response.data.priority,

                expiry_date: response.data.expiry_date

            });

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Notice"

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

                `http://127.0.0.1:8000/api/notices/update/${id}/`,

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Notice Updated Successfully"

            );

            setTimeout(() => {

                navigate("/notices");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Update Notice"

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

                        Loading Notice...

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

                                    Update Notice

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

        Notice Title

    </label>

    <input

        type="text"

        className="form-control"

        name="title"

        value={formData.title}

        onChange={handleChange}

        placeholder="Enter Notice Title"

        required

    />

</div>

<div className="mb-3">

    <label className="form-label">

        Notice Content

    </label>

    <textarea

        className="form-control"

        rows="5"

        name="content"

        value={formData.content}

        onChange={handleChange}

        placeholder="Enter Notice Content"

        required

    ></textarea>

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Priority

        </label>

        <select

            className="form-select"

            name="priority"

            value={formData.priority}

            onChange={handleChange}

        >

            <option value="LOW">

                LOW

            </option>

            <option value="MEDIUM">

                MEDIUM

            </option>

            <option value="HIGH">

                HIGH

            </option>

        </select>

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Expiry Date

        </label>

        <input

            type="date"

            className="form-control"

            name="expiry_date"

            value={formData.expiry_date}

            onChange={handleChange}

            required

        />

    </div>

</div>

<div className="alert alert-warning">

    <strong>Update Guidelines</strong>

    <ul className="mb-0 mt-2">

        <li>

            Changing the expiry date affects how long students can view this notice.

        </li>

        <li>

            HIGH priority notices should be used only for urgent announcements.

        </li>

        <li>

            Changes are visible immediately after saving.

        </li>

    </ul>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/notices")}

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

                "Update Notice"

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

export default NoticeUpdate;
                                