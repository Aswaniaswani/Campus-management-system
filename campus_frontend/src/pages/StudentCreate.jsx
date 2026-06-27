import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function StudentCreate() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [preview, setPreview] = useState(null);

    const [formData, setFormData] = useState({

        username: "",

        password: "",

        name: "",

        admission_number: "",

        email: "",

        department: "",

        semester: "",

        status: "ACTIVE",

        photo: null

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleImageChange = (e) => {

        const file = e.target.files[0];

        setFormData({

            ...formData,

            photo: file

        });

        if (file) {

            setPreview(

                URL.createObjectURL(file)

            );

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setMessage("");

        setError("");

        try {

            const data = new FormData();

            data.append(
                "username",
                formData.username
            );

            data.append(
                "password",
                formData.password
            );

            data.append(
                "name",
                formData.name
            );

            data.append(
                "admission_number",
                formData.admission_number
            );

            data.append(
                "email",
                formData.email
            );

            data.append(
                "department",
                formData.department
            );

            data.append(
                "semester",
                formData.semester
            );

            data.append(
                "status",
                formData.status
            );

            if (formData.photo) {

                data.append(
                    "photo",
                    formData.photo
                );

            }

            await axios.post(

                "http://127.0.0.1:8000/api/students/create/",

                data,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`,

                        "Content-Type":
                            "multipart/form-data"

                    }

                }

            );

            setMessage(

                "Student Created Successfully"

            );

            setTimeout(() => {

                navigate("/students");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Create Student"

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

                                    Create Student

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
                                <div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Username
        </label>

        <input
            type="text"
            className="form-control"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Password
        </label>

        <input
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
        />

    </div>

</div>

<div className="mb-3">

    <label className="form-label">
        Student Name
    </label>

    <input
        type="text"
        className="form-control"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
    />

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Admission Number
        </label>

        <input
            type="text"
            className="form-control"
            name="admission_number"
            value={formData.admission_number}
            onChange={handleChange}
            required
        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Email
        </label>

        <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
        />

    </div>

</div>

<div className="row">

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Department
        </label>

        <input
            type="text"
            className="form-control"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
        />

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Semester
        </label>

        <input
            type="number"
            min="1"
            max="8"
            className="form-control"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            required
        />

    </div>

</div>

<div className="row">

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

            <option value="ACTIVE">
                ACTIVE
            </option>

            <option value="INACTIVE">
                INACTIVE
            </option>

        </select>

    </div>

    <div className="col-md-6 mb-3">

        <label className="form-label">
            Photo
        </label>

        <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageChange}
        />

    </div>

</div>

{
    preview &&

    <div className="text-center mb-4">

        <img

            src={preview}

            alt="Preview"

            className="rounded-circle border shadow"

            width="150"

            height="150"

            style={{

                objectFit: "cover"

            }}

        />

    </div>
}

<div className="d-flex justify-content-between">

    <button

        type="button"

        className="btn btn-secondary"

        onClick={() => navigate("/students")}

    >

        Cancel

    </button>

    <button

        type="submit"

        className="btn btn-primary"

        disabled={loading}

    >

        {

            loading ?

            "Saving..."

            :

            "Create Student"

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

export default StudentCreate;