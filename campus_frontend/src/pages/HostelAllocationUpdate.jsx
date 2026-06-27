import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

function HostelAllocationUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [rooms, setRooms] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        student: "",

        room: "",

        allocated_date: "",

        vacated_date: "",

        status: "ACTIVE"

    });

    useEffect(() => {

        fetchStudents();

        fetchRooms();

        fetchAllocation();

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

        }

        catch {

            setError("Unable to Load Rooms");

        }

    };

    const fetchAllocation = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/hostel-allocation/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setFormData({

                student: response.data.student,

                room: response.data.room,

                allocated_date: response.data.allocated_date,

                vacated_date: response.data.vacated_date || "",

                status: response.data.status

            });

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Allocation"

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

                `http://127.0.0.1:8000/api/hostel-allocation/update/${id}/`,

                formData,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Allocation Updated Successfully"

            );

            setTimeout(() => {

                navigate("/hostel-allocation");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Update Allocation"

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

                        Loading Allocation...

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

                                    Update Hostel Allocation

                                </h4>

                            </div>

                            <div className="card-body">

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

        Room

    </label>

    <select

        className="form-select"

        name="room"

        value={formData.room}

        onChange={handleChange}

        required

    >

        <option value="">

            Select Room

        </option>

        {

            rooms.map(room => (

                <option

                    key={room.id}

                    value={room.id}

                >

                    {room.room_number}

                    {" - "}

                    {room.room_type}

                    {" ("}

                    {room.available}

                    {" Beds Available)"}

                </option>

            ))

        }

    </select>

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Allocation Date

        </label>

        <input

            type="date"

            className="form-control"

            name="allocated_date"

            value={formData.allocated_date}

            onChange={handleChange}

            required

        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Vacated Date

        </label>

        <input

            type="date"

            className="form-control"

            name="vacated_date"

            value={formData.vacated_date}

            onChange={handleChange}

        />

    </div>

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

        <option value="ACTIVE">

            ACTIVE

        </option>

        <option value="VACATED">

            VACATED

        </option>

    </select>

</div>

<div className="alert alert-info">

    <strong>Current Allocation Rules</strong>

    <ul className="mb-0 mt-2">

        <li>

            One student can have only one ACTIVE allocation.

        </li>

        <li>

            Room occupancy is updated automatically by the backend.

        </li>

        <li>

            A FULL room cannot receive new allocations.

        </li>

    </ul>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/hostel-allocation")}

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

            "Update Allocation"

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

export default HostelAllocationUpdate;