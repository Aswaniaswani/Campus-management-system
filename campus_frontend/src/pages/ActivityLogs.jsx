import React, {
    useEffect,
    useState
} from "react";

import axios from "axios";
import Layout from "../components/Layout";

function ActivityLogs() {

    const [logs, setLogs] = useState([]);

    const [filteredLogs, setFilteredLogs] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const token =
        localStorage.getItem("access");

    useEffect(() => {

        fetchLogs();

    }, []);

    useEffect(() => {

        setFilteredLogs(

            logs.filter(log =>

                log.user
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )

                ||

                log.action
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )

            )

        );

    }, [search, logs]);

    const fetchLogs = async () => {

        try {

            const response =
                await axios.get(

                    "http://127.0.0.1:8000/api/activity-logs/",

                    {

                        headers: {

                            Authorization:
                            `Bearer ${token}`

                        }

                    }

                );

            setLogs(response.data);

            setFilteredLogs(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Unable to Load Activity Logs"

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

                        Loading Activity Logs...

                    </h5>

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

                            <i className="bi bi-clock-history me-2"></i>

                            Activity Logs

                        </h4>

                    </div>

                    <div className="card-body">

                        {

                            error &&

                            <div className="alert alert-danger">

                                {error}

                            </div>

                        }

                        <div className="row mb-4">

                            <div className="col-md-4">

                                <div className="card bg-success text-white">

                                    <div className="card-body">

                                        <h6>

                                            Total Logs

                                        </h6>

                                        <h2>

                                            {logs.length}

                                        </h2>

                                    </div>

                                </div>

                            </div>

                            <div className="col-md-8">

                                <input

                                    type="text"

                                    className="form-control"

                                    placeholder="Search by User or Action..."

                                    value={search}

                                    onChange={(e)=>

                                        setSearch(

                                            e.target.value

                                        )

                                    }

                                />

                            </div>

                        </div>

                        <div className="table-responsive">

                            <table className="table table-hover table-bordered">

                                <thead className="table-dark">

                                    <tr>

                                        <th>ID</th>

                                        <th>User</th>

                                        <th>Action</th>

                                        <th>Date & Time</th>

                                    </tr>

                                </thead>

                                <tbody>
                                    {
                                        filteredLogs.length > 0 ?

                                        filteredLogs.map((log) => (

                                            <tr key={log.id}>

                                                <td>

                                                    {log.id}

                                                </td>

                                                <td>

                                                    {log.user}

                                                </td>

                                                <td>

                                                    {

                                                        log.action?.toUpperCase().includes("CREATE")

                                                        ?

                                                        <span className="badge bg-success">

                                                            {log.action}

                                                        </span>

                                                        :

                                                        log.action?.toUpperCase().includes("UPDATE")

                                                        ?

                                                        <span className="badge bg-warning text-dark">

                                                            {log.action}

                                                        </span>

                                                        :

                                                        log.action?.toUpperCase().includes("DELETE")

                                                        ?

                                                        <span className="badge bg-danger">

                                                            {log.action}

                                                        </span>

                                                        :

                                                        <span className="badge bg-primary">

                                                            {log.action}

                                                        </span>

                                                    }

                                                </td>

                                                <td>

                                                    {

                                                        new Date(

                                                            log.created_at

                                                        ).toLocaleString()

                                                    }

                                                </td>

                                            </tr>

                                        ))

                                        :

                                        <tr>

                                            <td

                                                colSpan="4"

                                                className="text-center"

                                            >

                                                <div className="py-4">

                                                    <i
                                                        className="bi bi-clock-history"
                                                        style={{fontSize:"40px"}}
                                                    ></i>

                                                    <h5 className="mt-3">

                                                        No Activity Logs Found

                                                    </h5>

                                                </div>

                                            </td>

                                        </tr>

}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default ActivityLogs;
                               