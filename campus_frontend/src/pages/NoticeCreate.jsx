import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function NoticeCreate() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        title: "",

        content: "",

        priority: "MEDIUM",

        expiry_date: ""

    });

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

                "http://127.0.0.1:8000/api/notices/create/",

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage("Notice Created Successfully");

            setTimeout(() => {

                navigate("/notices");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Create Notice"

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

                                    Create Notice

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

<div className="alert alert-info">

    <strong>Notice Guidelines</strong>

    <ul className="mb-0 mt-2">

        <li>Use HIGH priority only for urgent announcements.</li>

        <li>Students can view notices until the expiry date.</li>

        <li>Expired notices should no longer be displayed.</li>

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

        className="btn btn-primary"

        disabled={loading}

    >

        {

            loading

                ?

                "Creating..."

                :

                "Create Notice"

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

export default NoticeCreate;