import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";

function StaffDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [staff, setStaff] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchStaff();

    }, []);

    const fetchStaff = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/staff/${id}/`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setStaff(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Staff Details"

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

                        Loading Staff...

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

                            Staff Details

                        </h4>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 text-center">

                                {

                                    staff.photo ?

                                    <img

                                        src={staff.photo}

                                        alt={staff.name}

                                        className="img-fluid rounded-circle border shadow"

                                        style={{

                                            width: "220px",

                                            height: "220px",

                                            objectFit: "cover"

                                        }}

                                    />

                                    :

                                    <img

                                        src="https://via.placeholder.com/220"

                                        alt="No Photo"

                                        className="img-fluid rounded-circle border"

                                    />

                                }

                            </div>

                            <div className="col-md-8">

                                <table className="table table-bordered">

                                    <tbody>

                                        <tr>

                                            <th width="35%">

                                                Username

                                            </th>

                                            <td>

                                                {staff.username}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Name

                                            </th>

                                            <td>

                                                {staff.name}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Email

                                            </th>

                                            <td>

                                                {staff.email}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Phone

                                            </th>

                                            <td>

                                                {staff.phone}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Department

                                            </th>

                                            <td>

                                                {staff.department}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Designation

                                            </th>

                                            <td>

                                                {staff.designation}

                                            </td>

                                        </tr>

                                        <tr>

                                            <th>

                                                Status

                                            </th>

                                            <td>

                                                {

                                                    staff.status === "ACTIVE"

                                                    ?

                                                    <span className="badge bg-success">

                                                        ACTIVE

                                                    </span>

                                                    :

                                                    <span className="badge bg-danger">

                                                        INACTIVE

                                                    </span>

                                                }

                                            </td>

                                        </tr>

                                    </tbody>

                                </table>

                            </div>

                        </div>

                        <div className="d-flex justify-content-between mt-4">

                            <button

                                className="btn btn-secondary"

                                onClick={() => navigate("/staff")}

                            >

                                Back

                            </button>

                            {

                                role === "ADMIN" &&

                                <Link

                                    to={`/staff/edit/${staff.id}`}

                                    className="btn btn-warning"

                                >

                                    Edit Staff

                                </Link>

                            }

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default StaffDetail;