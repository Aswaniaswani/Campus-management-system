import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function AttendanceCreate() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        student: "",

        date: "",

        status: "PRESENT"

    });

    useEffect(() => {

        fetchStudents();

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

                "http://127.0.0.1:8000/api/attendance/create/",

                formData,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage("Attendance Added Successfully");

            setTimeout(() => {

                navigate("/attendance");

            }, 1000);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Failed to Create Attendance"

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

                    <div className="col-lg-7">

                        <div className="card shadow">

                            <div className="card-header bg-primary text-white">

                                <h4 className="mb-0">

                                    Create Attendance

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

                                                        {student.name}

                                                    </option>

                                                ))

                                            }

                                        </select>

                                    </div>

                                    <div className="mb-3">

                                        <label className="form-label">

                                            Attendance Date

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

                                            <option value="PRESENT">

                                                Present

                                            </option>

                                            <option value="ABSENT">

                                                Absent

                                            </option>

                                            <option value="LEAVE">

                                                Leave

                                            </option>

                                        </select>

                                    </div>

                                    <div className="d-flex justify-content-between">

                                        <button

                                            type="button"

                                            className="btn btn-secondary"

                                            onClick={() =>

                                                navigate("/attendance")

                                            }

                                        >

                                            Cancel

                                        </button>

                                        <button

                                            type="submit"

                                            className="btn btn-primary"

                                            disabled={loading}

                                        >

                                            {

                                                loading ?

                                                "Saving..."

                                                :

                                                "Save Attendance"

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

export default AttendanceCreate;