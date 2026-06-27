import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function HostelAllocation() {

    const role = localStorage.getItem("role");

    const [allocations, setAllocations] = useState([]);

    const [filteredAllocations, setFilteredAllocations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [roomFilter, setRoomFilter] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    useEffect(() => {

        fetchAllocations();

    }, []);

    useEffect(() => {

        let data = [...allocations];

        if (search) {

            data = data.filter(item =>

                item.student_name
                    .toLowerCase()
                    .includes(search.toLowerCase())

            );

        }

        if (roomFilter) {

            data = data.filter(

                item => item.room_number === roomFilter

            );

        }

        if (statusFilter) {

            data = data.filter(

                item => item.status === statusFilter

            );

        }

        setFilteredAllocations(data);

    }, [search, roomFilter, statusFilter, allocations]);

    const fetchAllocations = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/allocations/",

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setAllocations(response.data);

            setFilteredAllocations(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Hostel Allocations"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const deleteAllocation = async (id) => {

        if (!window.confirm("Delete this Allocation?"))

            return;

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/allocations/delete/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Allocation Deleted Successfully"

            );

            fetchAllocations();

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Delete Allocation"

            );

        }

    };

    const rooms = [

        ...new Set(

            allocations.map(

                item => item.room_number

            )

        )

    ];

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>

                            Hostel Allocation

                        </h2>

                        <p className="text-muted">

                            Allocate Students to Hostel Rooms

                        </p>

                    </div>

                    {

                        role === "ADMIN" &&

                        <Link

                            to="/allocations/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            New Allocation

                        </Link>

                    }

                </div>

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

                <div className="row mb-4">

                    <div className="col-md-4">

                        <div className="card bg-primary text-white shadow">

                            <div className="card-body">

                                <h6>

                                    Total Allocations

                                </h6>

                                <h2>

                                    {allocations.length}

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card bg-success text-white shadow">

                            <div className="card-body">

                                <h6>

                                    Active

                                </h6>

                                <h2>

                                    {

                                        allocations.filter(

                                            item =>

                                                item.status === "ACTIVE"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card bg-danger text-white shadow">

                            <div className="card-body">

                                <h6>

                                    Vacated

                                </h6>

                                <h2>

                                    {

                                        allocations.filter(

                                            item =>

                                                item.status === "VACATED"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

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

                            <div className="col-md-4">

                                <select

                                    className="form-select"

                                    value={roomFilter}

                                    onChange={(e) =>

                                        setRoomFilter(e.target.value)

                                    }

                                >

                                    <option value="">

                                        All Rooms

                                    </option>

                                    {

                                        rooms.map(room => (

                                            <option

                                                key={room}

                                                value={room}

                                            >

                                                {room}

                                            </option>

                                        ))

                                    }

                                </select>

                            </div>

                            <div className="col-md-4">

                                <select

                                    className="form-select"

                                    value={statusFilter}

                                    onChange={(e) =>

                                        setStatusFilter(e.target.value)

                                    }

                                >

                                    <option value="">

                                        All Status

                                    </option>

                                    <option value="ACTIVE">

                                        ACTIVE

                                    </option>

                                    <option value="VACATED">

                                        VACATED

                                    </option>

                                </select>

                            </div>

                        </div>
                        {
    loading ?

    <div className="text-center py-5">

        <div className="spinner-border text-primary"></div>

        <p className="mt-3">

            Loading Hostel Allocations...

        </p>

    </div>

    :

    <div className="table-responsive">

        <table className="table table-hover align-middle">

            <thead className="table-dark">

                <tr>

                    <th>#</th>

                    <th>Student</th>

                    <th>Room</th>

                    <th>Allocated Date</th>

                    <th>Vacated Date</th>

                    <th>Status</th>

                    <th className="text-center">

                        Actions

                    </th>

                </tr>

            </thead>

            <tbody>

                {

                    filteredAllocations.length > 0 ?

                    filteredAllocations.map((item, index) => (

                        <tr key={item.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                <strong>

                                    {item.student_name}

                                </strong>

                            </td>

                            <td>

                                {item.room_number}

                            </td>

                            <td>

                                {item.allocated_date}

                            </td>

                            <td>

                                {

                                    item.vacated_date ||

                                    "-"

                                }

                            </td>

                            <td>

                                {

                                    item.status === "ACTIVE"

                                    ?

                                    <span className="badge bg-success">

                                        ACTIVE

                                    </span>

                                    :

                                    <span className="badge bg-secondary">

                                        VACATED

                                    </span>

                                }

                            </td>

                            <td className="text-center">

                                <Link

                                    to={`/hostel-allocation/${item.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role === "ADMIN" &&

                                    <>

                                        <Link

                                            to={`/hostel-allocation/edit/${item.id}`}

                                            className="btn btn-warning btn-sm me-2"

                                        >

                                            <i className="bi bi-pencil-square"></i>

                                        </Link>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() =>

                                                deleteAllocation(item.id)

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

                            colSpan="7"

                            className="text-center py-4"

                        >

                            <h5 className="text-muted">

                                No Hostel Allocations Found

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

export default HostelAllocation;