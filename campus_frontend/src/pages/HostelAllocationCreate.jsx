import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function HostelAllocationCreate() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [rooms, setRooms] = useState([]);

    const [loading, setLoading] = useState(false);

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

            setRooms(

                response.data.filter(

                    room => room.status === "AVAILABLE"

                )

            );

        }

        catch {

            setError("Unable to Load Rooms");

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

                "http://127.0.0.1:8000/api/allocations/create/",

                formData,

                {

                    headers: {

                        Authorization:
                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Hostel Allocation Created Successfully"

            );

            setTimeout(() => {

                navigate("/allocations");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Create Allocation"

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

                    <div className="col-lg-8">

                        <div className="card shadow">

                            <div className="card-header bg-primary text-white">

                                <h4 className="mb-0">

                                    Create Hostel Allocation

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

    <strong>Note:</strong> Only rooms with available beds are listed. 
</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/allocations")}

    >

        Cancel

    </button>

    <button

        type="submit"

        className="btn btn-primary"

        disabled={loading}

    >

        {

            loading

            ?

            "Creating..."

            :

            "Create Allocation"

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

export default HostelAllocationCreate;