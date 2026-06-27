import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";

function RoomDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [room, setRoom] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchRoom();

    }, []);

    const fetchRoom = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/rooms/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setRoom(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Room Details"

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

                        Loading Room...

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

                            Room Details

                        </h4>

                    </div>

                    <div className="card-body">

                        <div className="text-center mb-4">

                            <div
                                className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center shadow"
                                style={{
                                    width: "120px",
                                    height: "120px",
                                    fontSize: "42px",
                                    fontWeight: "bold"
                                }}
                            >

                                {room.room_number}

                            </div>

                        </div>

                        <table className="table table-bordered">

                            <tbody>

                                <tr>

                                    <th width="35%">

                                        Room Number

                                    </th>

                                    <td>

                                        {room.room_number}

                                    </td>

                                </tr>

                                <tr>

                                    <th>

                                        Room Type

                                    </th>

                                    <td>

                                        {room.room_type}

                                    </td>

                                </tr>

                                <tr>

                                    <th>

                                        Capacity

                                    </th>

                                    <td>

                                        {room.capacity}

                                    </td>

                                </tr>

                                <tr>

                                    <th>

                                        Occupied Beds

                                    </th>

                                    <td>

                                        {room.occupied}

                                    </td>

                                </tr>

                                <tr>

                                    <th>

                                        Available Beds

                                    </th>

                                    <td>

                                        <span className="badge bg-info">

                                            {room.available}

                                        </span>

                                    </td>

                                </tr>

                                <tr>

                                    <th>

                                        Status

                                    </th>

                                    <td>

                                        {

                                            room.status === "AVAILABLE"

                                            ?

                                            <span className="badge bg-success">

                                                AVAILABLE

                                            </span>

                                            :

                                            room.status === "FULL"

                                            ?

                                            <span className="badge bg-danger">

                                                FULL

                                            </span>

                                            :

                                            <span className="badge bg-warning text-dark">

                                                MAINTENANCE

                                            </span>

                                        }

                                    </td>

                                </tr>

                                {

                                    room.created_at &&

                                    <tr>

                                        <th>

                                            Created At

                                        </th>

                                        <td>

                                            {

                                                new Date(

                                                    room.created_at

                                                ).toLocaleString()

                                            }

                                        </td>

                                    </tr>

                                }

                                {

                                    room.updated_at &&

                                    <tr>

                                        <th>

                                            Updated At

                                        </th>

                                        <td>

                                            {

                                                new Date(

                                                    room.updated_at

                                                ).toLocaleString()

                                            }

                                        </td>

                                    </tr>

                                }

                            </tbody>

                        </table>

                        <div className="d-flex justify-content-between mt-4">

                            <button

                                className="btn btn-secondary"

                                onClick={() => navigate("/rooms")}

                            >

                                Back

                            </button>

                            {

                                role === "ADMIN" &&

                                <Link

                                    to={`/rooms/edit/${room.id}`}

                                    className="btn btn-warning"

                                >

                                    <i className="bi bi-pencil-square me-2"></i>

                                    Edit Room

                                </Link>

                            }

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default RoomDetail;