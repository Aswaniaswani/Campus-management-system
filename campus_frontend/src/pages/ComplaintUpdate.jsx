import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

function ComplaintUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        student: "",

        title: "",

        description: "",

        status: "PENDING"

    });

    useEffect(() => {

        fetchStudents();

        fetchComplaint();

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

    const fetchComplaint = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/complaints/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setFormData({

                student: response.data.student,

                title: response.data.title,

                description: response.data.description,

                status: response.data.status

            });

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Complaint"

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

                `http://127.0.0.1:8000/api/complaints/update/${id}/`,

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Complaint Updated Successfully"

            );

            setTimeout(() => {

                navigate("/complaints");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Update Complaint"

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

                        Loading Complaint...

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

                                    Update Complaint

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

        Complaint Title

    </label>

    <input

        type="text"

        className="form-control"

        name="title"

        value={formData.title}

        onChange={handleChange}

        placeholder="Enter Complaint Title"

        required

    />

</div>

<div className="mb-3">

    <label className="form-label">

        Complaint Description

    </label>

    <textarea

        className="form-control"

        rows="5"

        name="description"

        value={formData.description}

        onChange={handleChange}

        placeholder="Describe the complaint"

        required

    ></textarea>

</div>

<div className="mb-3">

    <label className="form-label">

        Status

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

        <option value="IN_PROGRESS">

            IN PROGRESS

        </option>

        <option value="RESOLVED">

            RESOLVED

        </option>

    </select>

</div>

<div className="alert alert-warning">

    <strong>Update Guidelines</strong>

    <ul className="mb-0 mt-2">

        <li>

            Update the complaint status as it progresses.

        </li>

        <li>

            Use <strong>IN PROGRESS</strong> while the complaint is being investigated.

        </li>

        <li>

            Mark the complaint as <strong>RESOLVED</strong> only after it has been completely addressed.

        </li>

    </ul>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/complaints")}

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

                "Update Complaint"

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

export default ComplaintUpdate;
                                