import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Staff() {

    const role = localStorage.getItem("role");

    const [staff, setStaff] = useState([]);

    const [filteredStaff, setFilteredStaff] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [department, setDepartment] = useState("");

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    useEffect(() => {

        fetchStaff();

    }, []);

    useEffect(() => {

        let data = [...staff];

        if (search) {

            data = data.filter(item =>

                item.name.toLowerCase().includes(search.toLowerCase()) ||

                item.email.toLowerCase().includes(search.toLowerCase())

            );

        }

        if (department) {

            data = data.filter(

                item => item.department === department

            );

        }

        setFilteredStaff(data);

    }, [search, department, staff]);

    const fetchStaff = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/staff/",

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setStaff(response.data);

            setFilteredStaff(response.data);

        }

        catch (error) {

            setError(

                "Unable to Load Staff"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const deleteStaff = async (id) => {

        if (!window.confirm("Delete this Staff?"))

            return;

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/staff/delete/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Staff Deleted Successfully"

            );

            fetchStaff();

        }

        catch {

            setError(

                "Delete Failed"

            );

        }

    };

    const departments = [

        ...new Set(

            staff.map(item => item.department)

        )

    ];

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>

                            Staff Management

                        </h2>

                        <p className="text-muted">

                            Manage all staff members

                        </p>

                    </div>

                    {

                        role === "ADMIN" &&

                        <Link

                            to="/staff/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            Add Staff

                        </Link>

                    }

                </div>

                {message &&

                    <div className="alert alert-success">

                        {message}

                    </div>

                }

                {error &&

                    <div className="alert alert-danger">

                        {error}

                    </div>

                }

                <div className="row mb-4">

                    <div className="col-md-3">

                        <div className="card bg-primary text-white shadow">

                            <div className="card-body">

                                <h6>Total Staff</h6>

                                <h2>

                                    {staff.length}

                                </h2>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow">

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-6">

                                <input

                                    type="text"

                                    className="form-control"

                                    placeholder="Search Staff..."

                                    value={search}

                                    onChange={(e) =>

                                        setSearch(e.target.value)

                                    }

                                />

                            </div>

                            <div className="col-md-6">

                                <select

                                    className="form-select"

                                    value={department}

                                    onChange={(e) =>

                                        setDepartment(e.target.value)

                                    }

                                >

                                    <option value="">

                                        All Departments

                                    </option>

                                    {

                                        departments.map(dep => (

                                            <option

                                                key={dep}

                                                value={dep}

                                            >

                                                {dep}

                                            </option>

                                        ))

                                    }

                                </select>

                            </div>

                        </div>
                        {
    loading ?

    <div className="text-center py-5">

        <div className="spinner-border text-primary"></div>

        <p className="mt-3">

            Loading Staff...

        </p>

    </div>

    :

    <div className="table-responsive">

        <table className="table table-hover align-middle">

            <thead className="table-dark">

                <tr>

                    <th>#</th>

                    <th>Name</th>

                    <th>Email</th>

                    <th>Department</th>

                    <th>Designation</th>

                    <th className="text-center">

                        Actions

                    </th>

                </tr>

            </thead>

            <tbody>

                {

                    filteredStaff.length > 0 ?

                    filteredStaff.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                {item.name}

                            </td>

                            <td>

                                {item.email}

                            </td>

                            <td>

                                {item.department}

                            </td>

                            <td>

                                {item.designation}

                            </td>

                            <td className="text-center">

                                <Link

                                    to={`/staff/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role === "ADMIN" &&

                                    <>

                                        <Link

                                            to={`/staff/edit/${item.id}`}

                                            className="btn btn-warning btn-sm me-2"

                                        >

                                            <i className="bi bi-pencil-square"></i>

                                        </Link>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() =>

                                                deleteStaff(item.id)

                                            }

                                        >

                                            <i className="bi bi-trash"></i>

                                        </button>

                                    </>

                                }

                            </td>

                        </tr>

                    ))

                    :

                    <tr>

                        <td

                            colSpan="6"

                            className="text-center py-4"

                        >

                            <h5 className="text-muted">

                                No Staff Found

                            </h5>

                        </td>

                    </tr>

                }

            </tbody>

        </table>

    </div>

}

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default Staff;