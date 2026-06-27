import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Students() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchStudents();

    }, []);

    const fetchStudents = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/students/",

                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("access")}`
                    }
                }

            );

            setStudents(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const deleteStudent = async (id) => {

        if (!window.confirm("Delete this student?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/students/delete/${id}/`,

                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("access")}`
                    }
                }

            );

            fetchStudents();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredStudents = students.filter((student) =>

        student.name.toLowerCase().includes(search.toLowerCase()) ||

        student.admission_number.toLowerCase().includes(search.toLowerCase()) ||

        student.department.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <Layout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Students

                    </h2>

                    <p className="text-muted">

                        Manage all registered students

                    </p>

                </div>

                <Link

                    to="/student-create"

                    className="btn btn-primary"

                >

                    <i className="bi bi-plus-circle me-2"></i>

                    Add Student

                </Link>

            </div>

            <div className="card shadow">

                <div className="card-body">

                    <div className="row mb-3">

                        <div className="col-md-4">

                            <input

                                type="text"

                                className="form-control"

                                placeholder="Search Student..."

                                value={search}

                                onChange={(e) =>

                                    setSearch(e.target.value)

                                }

                            />

                        </div>

                    </div>

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Sl No</th>

                                    <th>Name</th>

                                    <th>Admission No</th>

                                    <th>Email</th>

                                    <th>Department</th>

                                    <th>Semester</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    filteredStudents.length === 0 ?

                                        (

                                            <tr>

                                                <td
                                                    colSpan="8"
                                                    className="text-center"
                                                >

                                                    No Students Found

                                                </td>

                                            </tr>

                                        )

                                        :

                                        (

                                            filteredStudents.map((student, index) => (

                                                <tr key={student.id}>

                                                    <td>

                                                        {index + 1}

                                                    </td>

                                                    <td>

                                                        {student.name}

                                                    </td>

                                                    <td>

                                                        {student.admission_number}

                                                    </td>

                                                    <td>

                                                        {student.email}

                                                    </td>

                                                    <td>

                                                        {student.department}

                                                    </td>

                                                    <td>

                                                        {student.semester}

                                                    </td>

                                                    <td>

                                                        <span

                                                            className={`badge ${

                                                                student.status === "ACTIVE"

                                                                    ? "bg-success"

                                                                    : "bg-danger"

                                                            }`}

                                                        >

                                                            {student.status}

                                                        </span>

                                                    </td>

                                                    <td>

                                                        <Link

                                                            to={`/students/${student.id}`}

                                                            className="btn btn-sm btn-info me-2"

                                                        >

                                                            <i className="bi bi-eye"></i>

                                                        </Link>

                                                        <Link

                                                            to={`/students/edit/${student.id}`}

                                                            className="btn btn-sm btn-warning me-2"

                                                        >

                                                            <i className="bi bi-pencil-square"></i>

                                                        </Link>

                                                        <button

                                                            className="btn btn-sm btn-danger"

                                                            onClick={() =>

                                                                deleteStudent(student.id)

                                                            }

                                                        >

                                                            <i className="bi bi-trash"></i>

                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                        )

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default Students;