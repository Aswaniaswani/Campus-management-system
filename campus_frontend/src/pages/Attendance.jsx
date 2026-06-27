import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Attendance() {

    const role = localStorage.getItem("role");

    const [attendance, setAttendance] = useState([]);

    const [summary, setSummary] = useState({

        present: 0,

        absent: 0,

        percentage: 0

    });

    const [search, setSearch] = useState("");

    const [dateFilter, setDateFilter] = useState("");

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchAttendance();

    }, []);

    const fetchAttendance = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/attendance/",

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            if (role === "STUDENT") {

                setAttendance(response.data.attendance || []);

                setSummary(

                    response.data.summary || {

                        present: 0,

                        absent: 0,

                        percentage: 0

                    }

                );

            }

            else {

                setAttendance(response.data);

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteAttendance = async (id) => {

        if (!window.confirm("Delete Attendance Record?")) {

            return;

        }

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/attendance/delete/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            fetchAttendance();

        }

        catch (error) {

            console.log(error);

        }

    };

    const filteredAttendance = attendance.filter((item) => {

        const matchesSearch =

            item.student_name
                ?.toLowerCase()
                .includes(search.toLowerCase()) ||

            item.admission_number
                ?.toLowerCase()
                .includes(search.toLowerCase());

        const matchesDate =

            dateFilter === "" ||

            item.date === dateFilter;

        return matchesSearch && matchesDate;

    });

    if (loading) {

        return (

            <Layout>

                <div className="text-center mt-5">

                    <div
                        className="spinner-border text-primary"
                    ></div>

                    <h5 className="mt-3">

                        Loading Attendance...

                    </h5>

                </div>

            </Layout>

        );

    }

    return (

        <Layout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">

                        Attendance Management

                    </h2>

                    <p className="text-muted">

                        Manage Student Attendance

                    </p>

                </div>

                {
                    role !== "STUDENT" && (

                        <Link

                            to="/attendance/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            Mark Attendance

                        </Link>

                    )
                }

            </div>

            {
                role === "STUDENT" && (

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Present

                                    </h6>

                                    <h2 className="text-success">

                                        {summary.present}

                                    </h2>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Absent

                                    </h6>

                                    <h2 className="text-danger">

                                        {summary.absent}

                                    </h2>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="card shadow border-0">

                                <div className="card-body text-center">

                                    <h6>

                                        Attendance %

                                    </h6>

                                    <h2 className="text-primary">

                                        {summary.percentage}%

                                    </h2>

                                </div>

                            </div>

                        </div>

                    </div>

                )
            }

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

                        <div className="col-md-3">

                            <input

                                type="date"

                                className="form-control"

                                value={dateFilter}

                                onChange={(e) =>
                                    setDateFilter(e.target.value)
                                }

                            />

                        </div>

                    </div>

                    <div className="table-responsive">

    <table className="table table-hover align-middle">

        <thead className="table-dark">

            <tr>

                <th>Sl No</th>

                <th>Student</th>

                <th>Admission No</th>

                <th>Date</th>

                <th>Status</th>

                <th>Marked By</th>

                {

                    role !== "STUDENT" && (

                        <th width="180">

                            Actions

                        </th>

                    )

                }

            </tr>

        </thead>

        <tbody>

            {

                filteredAttendance.length === 0 ?

                (

                    <tr>

                        <td

                            colSpan={role === "STUDENT" ? 6 : 7}

                            className="text-center py-4"

                        >

                            No Attendance Records Found

                        </td>

                    </tr>

                )

                :

                (

                    filteredAttendance.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                {item.student_name}

                            </td>

                            <td>

                                {item.admission_number}

                            </td>

                            <td>

                                {item.date}

                            </td>

                            <td>

                                {

                                    item.status === "PRESENT" ?

                                    (

                                        <span className="badge bg-success">

                                            PRESENT

                                        </span>

                                    )

                                    :

                                    item.status === "ABSENT" ?

                                    (

                                        <span className="badge bg-danger">

                                            ABSENT

                                        </span>

                                    )

                                    :

                                    (

                                        <span className="badge bg-warning text-dark">

                                            LEAVE

                                        </span>

                                    )

                                }

                            </td>

                            <td>

                                {item.staff_name}

                            </td>

                            {

                                role !== "STUDENT" && (

                                    <td>

                                        <Link

                                            to={`/attendance/${item.id}`}

                                            className="btn btn-info btn-sm me-2"

                                        >

                                            <i className="bi bi-eye"></i>

                                        </Link>

                                        <Link

                                            to={`/attendance/edit/${item.id}`}

                                            className="btn btn-warning btn-sm me-2"

                                        >

                                            <i className="bi bi-pencil-square"></i>

                                        </Link>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() =>

                                                deleteAttendance(item.id)

                                            }

                                        >

                                            <i className="bi bi-trash"></i>

                                        </button>

                                    </td>

                                )

                            }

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

export default Attendance;
                