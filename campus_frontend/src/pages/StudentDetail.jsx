import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";

function StudentDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [student, setStudent] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchStudent();

    }, []);

    const fetchStudent = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/students/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setStudent(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to load student."

            );

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                    <h5 className="mt-3">

                        Loading Student...

                    </h5>

                </div>

            </Layout>

        );

    }

    if (error) {

        return (

            <Layout>

                <div className="alert alert-danger">

                    {error}

                </div>

            </Layout>

        );

    }

    return (

        <Layout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h4 className="mb-0">

                            Student Details

                        </h4>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 text-center">

                                {

                                    student.photo ?

                                    <img

                                        src={student.photo}

                                        alt={student.name}

                                        className="img-fluid rounded-circle border shadow"

                                        style={{

                                            width: "220px",

                                            height: "220px",

                                            objectFit: "cover"

                                        }}

                                    />

                                    :

                                    <img

                                        src="https://via.placeholder.com/220"

                                        alt="No Photo"

                                        className="img-fluid rounded-circle border"

                                    />

                                }

                            </div>

                            <div className="col-md-8">

                                <table className="table table-bordered">

                                    <tbody>

                                        <tr>

                                            <th width="35%">

                                                Name

                                            </th>

                                            <td>

                                                {student.name}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Admission Number

                                            </th>

                                            <td>

                                                {student.admission_number}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Email

                                            </th>

                                            <td>

                                                {student.email}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Department

                                            </th>

                                            <td>

                                                {student.department}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Semester

                                            </th>

                                            <td>

                                                {student.semester}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Status

                                            </th>

                                            <td>

                                                {

                                                    student.status === "ACTIVE"

                                                    ?

                                                    <span className="badge bg-success">

                                                        ACTIVE

                                                    </span>

                                                    :

                                                    <span className="badge bg-danger">

                                                        INACTIVE

                                                    </span>

                                                }

                                            </td>

                                        </tr>

                                    </tbody>

                                </table>

                            </div>

                        </div>

                        <div className="d-flex justify-content-between mt-4">

                            <button

                                className="btn btn-secondary"

                                onClick={() =>

                                    navigate("/students")

                                }

                            >

                                Back

                            </button>

                            {

                                role === "ADMIN" &&

                                <Link

                                    to={`/students/edit/${student.id}`}

                                    className="btn btn-warning"

                                >

                                    Edit Student

                                </Link>

                            }

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default StudentDetail;