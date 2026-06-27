import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function EventCreate() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        category: "",

        date: "",

        capacity: "",

        status: "UPCOMING"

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

                "http://127.0.0.1:8000/api/events/create/",

                formData,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Event Created Successfully"

            );

            setTimeout(() => {

                navigate("/events");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Create Event"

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

                                    Create Event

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

        Event Title

    </label>

    <input

        type="text"

        className="form-control"

        name="title"

        value={formData.title}

        onChange={handleChange}

        placeholder="Enter Event Title"

        required

    />

</div>

<div className="mb-3">

    <label className="form-label">

        Description

    </label>

    <textarea

        className="form-control"

        rows="4"

        name="description"

        value={formData.description}

        onChange={handleChange}

        placeholder="Enter Event Description"

        required

    ></textarea>

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Category

        </label>

        <input

            type="text"

            className="form-control"

            name="category"

            value={formData.category}

            onChange={handleChange}

            placeholder="Technical / Sports / Cultural"

            required

        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Event Date

        </label>

        <input

            type="date"

            className="form-control"

            name="date"

            value={formData.date}

            onChange={handleChange}

            required

        />

    </div>

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Capacity

        </label>

        <input

            type="number"

            className="form-control"

            name="capacity"

            value={formData.capacity}

            onChange={handleChange}

            min="1"

            required

        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Status

        </label>

        <select

            className="form-select"

            name="status"

            value={formData.status}

            onChange={handleChange}

        >

            <option value="UPCOMING">

                UPCOMING

            </option>

            <option value="ONGOING">

                ONGOING

            </option>

            <option value="COMPLETED">

                COMPLETED

            </option>

        </select>

    </div>

</div>

<div className="alert alert-info">

    <strong>Note:</strong> Students will be able to register only when the event status is <strong>UPCOMING</strong> .

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/events")}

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

            "Create Event"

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

export default EventCreate;