import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Rooms() {

    const role = localStorage.getItem("role");

    const [rooms, setRooms] = useState([]);

    const [filteredRooms, setFilteredRooms] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [roomType, setRoomType] = useState("");

    const [status, setStatus] = useState("");

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    useEffect(() => {

        fetchRooms();

    }, []);

    useEffect(() => {

        let data = [...rooms];

        if (search) {

            data = data.filter(room =>

                room.room_number
                    .toLowerCase()
                    .includes(search.toLowerCase())

            );

        }

        if (roomType) {

            data = data.filter(

                room => room.room_type === roomType

            );

        }

        if (status) {

            data = data.filter(

                room => room.status === status

            );

        }

        setFilteredRooms(data);

    }, [search, roomType, status, rooms]);

    const fetchRooms = async () => {

        try {

            const response = await axios.get(

                "http://127.0.0.1:8000/api/rooms/",

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setRooms(response.data);

            setFilteredRooms(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Rooms"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const deleteRoom = async (id) => {

        if (!window.confirm("Delete this Room?"))

            return;

        try {

            await axios.delete(

                `http://127.0.0.1:8000/api/rooms/delete/${id}/`,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Room Deleted Successfully"

            );

            fetchRooms();

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Delete Room"

            );

        }

    };

    const roomTypes = [

        ...new Set(

            rooms.map(room => room.room_type)

        )

    ];

    return (

        <Layout>

            <div className="container-fluid">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2>

                            Room Management

                        </h2>

                        <p className="text-muted">

                            Manage Hostel Rooms

                        </p>

                    </div>

                    {

                        role === "ADMIN" &&

                        <Link

                            to="/rooms/create"

                            className="btn btn-primary"

                        >

                            <i className="bi bi-plus-circle me-2"></i>

                            Add Room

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

                    <div className="col-md-3">

                        <div className="card bg-primary text-white shadow">

                            <div className="card-body">

                                <h6>Total Rooms</h6>

                                <h2>

                                    {rooms.length}

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card bg-success text-white shadow">

                            <div className="card-body">

                                <h6>Available</h6>

                                <h2>

                                    {

                                        rooms.filter(

                                            room => room.status === "AVAILABLE"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card bg-danger text-white shadow">

                            <div className="card-body">

                                <h6>Full Rooms</h6>

                                <h2>

                                    {

                                        rooms.filter(

                                            room => room.status === "FULL"

                                        ).length

                                    }

                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card bg-warning text-dark shadow">

                            <div className="card-body">

                                <h6>Maintenance</h6>

                                <h2>

                                    {

                                        rooms.filter(

                                            room => room.status === "MAINTENANCE"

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

                                    placeholder="Search Room Number..."

                                    value={search}

                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }

                                />

                            </div>

                            <div className="col-md-4">

                                <select

                                    className="form-select"

                                    value={roomType}

                                    onChange={(e) =>
                                        setRoomType(e.target.value)
                                    }

                                >

                                    <option value="">

                                        All Room Types

                                    </option>

                                    {

                                        roomTypes.map(type => (

                                            <option
                                                key={type}
                                                value={type}
                                            >

                                                {type}

                                            </option>

                                        ))

                                    }

                                </select>

                            </div>

                            <div className="col-md-4">

                                <select

                                    className="form-select"

                                    value={status}

                                    onChange={(e) =>
                                        setStatus(e.target.value)
                                    }

                                >

                                    <option value="">

                                        All Status

                                    </option>

                                    <option value="AVAILABLE">

                                        AVAILABLE

                                    </option>

                                    <option value="FULL">

                                        FULL

                                    </option>

                                    <option value="MAINTENANCE">

                                        MAINTENANCE

                                    </option>

                                </select>

                            </div>

                        </div>
                        {
    loading ?

    <div className="text-center py-5">

        <div className="spinner-border text-primary"></div>

        <p className="mt-3">

            Loading Rooms...

        </p>

    </div>

    :

    <div className="table-responsive">

        <table className="table table-hover align-middle">

            <thead className="table-dark">

                <tr>

                    <th>#</th>

                    <th>Room No.</th>

                    <th>Room Type</th>

                    <th>Capacity</th>

                    <th>Occupied</th>

                    <th>Available</th>

                    <th>Status</th>

                    <th className="text-center">

                        Actions

                    </th>

                </tr>

            </thead>

            <tbody>

                {

                    filteredRooms.length > 0 ?

                    filteredRooms.map((room, index) => (

                        <tr key={room.id}>

                            <td>

                                {index + 1}

                            </td>

                            <td>

                                <strong>

                                    {room.room_number}

                                </strong>

                            </td>

                            <td>

                                {room.room_type}

                            </td>

                            <td>

                                {room.capacity}

                            </td>

                            <td>

                                {room.occupied}

                            </td>

                            <td>

                                <span className="badge bg-info">

                                    {room.available}

                                </span>

                            </td>

                            <td>

                                {

                                    room.status === "AVAILABLE" ?

                                    <span className="badge bg-success">

                                        AVAILABLE

                                    </span>

                                    :

                                    room.status === "FULL" ?

                                    <span className="badge bg-danger">

                                        FULL

                                    </span>

                                    :

                                    <span className="badge bg-warning text-dark">

                                        MAINTENANCE

                                    </span>

                                }

                            </td>

                            <td className="text-center">

                                <Link

                                    to={`/rooms/${room.id}`}

                                    className="btn btn-info btn-sm me-2"

                                >

                                    <i className="bi bi-eye"></i>

                                </Link>

                                {

                                    role === "ADMIN" &&

                                    <>

                                        <Link

                                            to={`/rooms/edit/${room.id}`}

                                            className="btn btn-warning btn-sm me-2"

                                        >

                                            <i className="bi bi-pencil-square"></i>

                                        </Link>

                                        <button

                                            className="btn btn-danger btn-sm"

                                            onClick={() => deleteRoom(room.id)}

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

                            colSpan="8"

                            className="text-center py-4"

                        >

                            <h5 className="text-muted">

                                No Rooms Found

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

export default Rooms;