import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";

function HostelAllocationDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [allocation, setAllocation] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchAllocation();

    }, []);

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

            setAllocation(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Hostel Allocation"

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

                        Loading Allocation...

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

                            Hostel Allocation Details

                        </h4>

                    </div>

                    <div className="card-body">
                        <div className="row">

    <div className="col-md-4 text-center">

        <div
            className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center shadow"
            style={{
                width: "120px",
                height: "120px",
                fontSize: "42px",
                fontWeight: "bold"
            }}
        >

            {allocation.room_number}

        </div>

        <h4 className="mt-3">

            {allocation.student_name}

        </h4>

    </div>

    <div className="col-md-8">

        <table className="table table-bordered">

            <tbody>

                <tr>

                    <th width="35%">

                        Student

                    </th>

                    <td>

                        {allocation.student_name}

                    </td>

                </tr>

                <tr>

                    <th>

                        Room Number

                    </th>

                    <td>

                        {allocation.room_number}

                    </td>

                </tr>

                <tr>

                    <th>

                        Allocation Date

                    </th>

                    <td>

                        {allocation.allocated_date}

                    </td>

                </tr>

                <tr>

                    <th>

                        Vacated Date

                    </th>

                    <td>

                        {

                            allocation.vacated_date ||

                            "-"

                        }

                    </td>

                </tr>

                <tr>

                    <th>

                        Status

                    </th>

                    <td>

                        {

                            allocation.status === "ACTIVE"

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

                </tr>

                {

                    allocation.created_at &&

                    <tr>

                        <th>

                            Created At

                        </th>

                        <td>

                            {

                                new Date(

                                    allocation.created_at

                                ).toLocaleString()

                            }

                        </td>

                    </tr>

                }

                {

                    allocation.updated_at &&

                    <tr>

                        <th>

                            Updated At

                        </th>

                        <td>

                            {

                                new Date(

                                    allocation.updated_at

                                ).toLocaleString()

                            }

                        </td>

                    </tr>

                }

            </tbody>

        </table>

    </div>

</div>

<div className="d-flex justify-content-between mt-4">

    <button

        className="btn btn-secondary"

        onClick={() => navigate("/hostel-allocation")}

    >

        Back

    </button>

    {

        role === "ADMIN" &&

        <Link

            to={`/hostel-allocation/edit/${allocation.id}`}

            className="btn btn-warning"

        >

            <i className="bi bi-pencil-square me-2"></i>

            Edit Allocation

        </Link>

    }

</div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default HostelAllocationDetail;
                    