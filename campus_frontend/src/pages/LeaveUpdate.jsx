import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function LeaveUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        student: "",

        from_date: "",

        to_date: "",

        reason: "",

        status: "PENDING"

    });

    useEffect(() => {

        if (role !== "STUDENT") {

            fetchStudents();

        }

        fetchLeave();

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

        catch (error) {

            console.log(error);

        }

    };

    const fetchLeave = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/leaves/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setFormData({

                student: response.data.student,

                from_date: response.data.from_date,

                to_date: response.data.to_date,

                reason: response.data.reason,

                status: response.data.status

            });

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to load leave."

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

                `http://127.0.0.1:8000/api/leaves/update/${id}/`,

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Leave Updated Successfully"

            );

            setTimeout(() => {

                navigate("/leaves");

            }, 1000);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Update Failed"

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

                        Loading Leave...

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

                                    Update Leave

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

                                    {

                                        role !== "STUDENT" &&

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

                                                            {student.name}

                                                        </option>

                                                    ))

                                                }

                                            </select>

                                        </div>

                                    }

                                    <div className="row">

                                        <div className="col-md-6">

                                            <div className="mb-3">

                                                <label className="form-label">

                                                    From Date

                                                </label>

                                                <input

                                                    type="date"

                                                    className="form-control"

                                                    name="from_date"

                                                    value={formData.from_date}

                                                    onChange={handleChange}

                                                    required

                                                />

                                            </div>

                                        </div>

                                        <div className="col-md-6">

                                            <div className="mb-3">

                                                <label className="form-label">

                                                    To Date

                                                </label>

                                                <input

                                                    type="date"

                                                    className="form-control"

                                                    name="to_date"

                                                    value={formData.to_date}

                                                    onChange={handleChange}

                                                    required

                                                />

                                            </div>

                                        </div>

                                    </div>

                                    <div className="mb-3">

                                        <label className="form-label">

                                            Reason

                                        </label>

                                        <textarea

                                            className="form-control"

                                            rows="4"

                                            name="reason"

                                            value={formData.reason}

                                            onChange={handleChange}

                                            required

                                        ></textarea>

                                    </div>

                                    {

                                        role === "ADMIN" &&

                                        <div className="mb-4">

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

                                                    Pending

                                                </option>

                                                <option value="APPROVED">

                                                    Approved

                                                </option>

                                                <option value="REJECTED">

                                                    Rejected

                                                </option>

                                            </select>

                                        </div>

                                    }

                                    <div className="d-flex justify-content-between">

                                        <button

                                            type="button"

                                            className="btn btn-secondary"

                                            onClick={() =>

                                                navigate("/leaves")

                                            }

                                        >

                                            Cancel

                                        </button>

                                        <button

                                            type="submit"

                                            className="btn btn-warning"

                                            disabled={saving}

                                        >

                                            {

                                                saving ?

                                                "Updating..."

                                                :

                                                "Update Leave"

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

export default LeaveUpdate;