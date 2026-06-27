import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";

function NoticeDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const [notice, setNotice] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetchNotice();

    }, []);

    const fetchNotice = async () => {

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/notices/${id}/`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`

                    }

                }

            );

            setNotice(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Notice"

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

                        Loading Notice...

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

                            Notice Details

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

        <i className="bi bi-megaphone-fill"></i>

    </div>

    <h3 className="mt-3">

        {notice.title}

    </h3>

</div>

<table className="table table-bordered">

    <tbody>

        <tr>

            <th width="35%">

                Notice Title

            </th>

            <td>

                {notice.title}

            </td>

        </tr>

        <tr>

            <th>

                Content

            </th>

            <td style={{ whiteSpace: "pre-wrap" }}>

                {notice.content}

            </td>

        </tr>

        <tr>

            <th>

                Priority

            </th>

            <td>

                {

                    notice.priority === "HIGH"

                    ?

                    <span className="badge bg-danger">

                        HIGH

                    </span>

                    :

                    notice.priority === "MEDIUM"

                    ?

                    <span className="badge bg-warning text-dark">

                        MEDIUM

                    </span>

                    :

                    <span className="badge bg-success">

                        LOW

                    </span>

                }

            </td>

        </tr>

        <tr>

            <th>

                Expiry Date

            </th>

            <td>

                {

                    new Date(

                        notice.expiry_date

                    ).toLocaleDateString()

                }

            </td>

        </tr>

        {

            notice.created_at &&

            <tr>

                <th>

                    Created At

                </th>

                <td>

                    {

                        new Date(

                            notice.created_at

                        ).toLocaleString()

                    }

                </td>

            </tr>

        }

        {

            notice.updated_at &&

            <tr>

                <th>

                    Updated At

                </th>

                <td>

                    {

                        new Date(

                            notice.updated_at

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

        onClick={() => navigate("/notices")}

    >

        Back

    </button>

    {

        role === "ADMIN" &&

        <Link

            to={`/notices/edit/${notice.id}`}

            className="btn btn-warning"

        >

            <i className="bi bi-pencil-square me-2"></i>

            Edit Notice

        </Link>

    }

</div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default NoticeDetail;
                    