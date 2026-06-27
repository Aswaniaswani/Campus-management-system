import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function RoomCreate() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        room_number: "",

        room_type: "BOYS",

        capacity: "",

        occupied: 0,

        status: "AVAILABLE"

    });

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

                "http://127.0.0.1:8000/api/rooms/create/",

                formData,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setMessage(

                "Room Created Successfully"

            );

            setTimeout(() => {

                navigate("/rooms");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Create Room"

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

                                    Create Room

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

        Room Number

    </label>

    <input

        type="text"

        className="form-control"

        name="room_number"

        value={formData.room_number}

        onChange={handleChange}

        placeholder="Enter Room Number"

        required

    />

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Room Type

        </label>

        <select

            className="form-select"

            name="room_type"

            value={formData.room_type}

            onChange={handleChange}

        >

            <option value="BOYS">

                BOYS

            </option>

            <option value="GIRLS">

                GIRLS

            </option>

        </select>

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Capacity

        </label>

        <input

            type="number"

            min="1"

            className="form-control"

            name="capacity"

            value={formData.capacity}

            onChange={handleChange}

            required

        />

    </div>

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Occupied Beds

        </label>

        <input

            type="number"

            min="0"

            className="form-control"

            name="occupied"

            value={formData.occupied}

            onChange={handleChange}

            required

        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">

            Status

        </label>

        <select

            className="form-select"

            name="status"

            value={formData.status}

            onChange={handleChange}

        >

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

<div className="alert alert-info">

    <strong>Available Beds:</strong>{" "}

    {

        Number(formData.capacity || 0) -

        Number(formData.occupied || 0)

    }

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/rooms")}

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

            "Create Room"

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

export default RoomCreate;