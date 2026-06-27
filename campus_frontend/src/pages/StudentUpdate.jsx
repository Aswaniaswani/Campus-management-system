import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

function StudentUpdate() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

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

    useEffect(() => {

        fetchStudent();

    }, []);

    const fetchStudent = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/students/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setFormData({

                username: response.data.username || "",

                password: "",

                name: response.data.name,

                admission_number: response.data.admission_number,

                email: response.data.email,

                department: response.data.department,

                semester: response.data.semester,

                status: response.data.status,

                photo: null

            });

            if (response.data.photo) {

                setPreview(response.data.photo);

            }

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Student"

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

        setSaving(true);

        setMessage("");

        setError("");

        try {

            const data = new FormData();

            data.append("username", formData.username);

            if (formData.password) {

                data.append("password", formData.password);

            }

            data.append("name", formData.name);

            data.append("admission_number", formData.admission_number);

            data.append("email", formData.email);

            data.append("department", formData.department);

            data.append("semester", formData.semester);

            data.append("status", formData.status);

            if (formData.photo) {

                data.append("photo", formData.photo);

            }

            await axios.put(

                `http://127.0.0.1:8000/api/students/update/${id}/`,

                data,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`,

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            setMessage(

                "Student Updated Successfully"

            );

            setTimeout(() => {

                navigate("/students");

            }, 1200);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Update Student"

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

                        Loading Student...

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

                                    Update Student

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
            placeholder="Leave blank to keep current password"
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
            Student Photo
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

            alt="Student"

            className="rounded-circle border shadow"

            style={{
                width: "170px",
                height: "170px",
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

        className="btn btn-warning"

        disabled={saving}

    >

        {

            saving

            ?

            "Updating..."

            :

            "Update Student"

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

export default StudentUpdate;
                                