import React, {
    useState
} from "react";

import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

function Search() {

    const [query, setQuery] = useState("");

    const [results, setResults] = useState({});

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const token = localStorage.getItem("access");

    const searchData = async () => {

        if (!query.trim()) {

            setError("Please enter something to search.");

            return;

        }

        setLoading(true);

        setError("");

        try {

            const response = await axios.get(

                `http://127.0.0.1:8000/api/search/?q=${query}`,

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }

            );

            setResults(response.data);

        }

        catch (error) {

            setError(

                error.response?.data?.error ||

                "Search failed."

            );

        }

        finally {

            setLoading(false);

        }

    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter") {

            searchData();

        }

    };

    return (

        <Layout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h4 className="mb-0">

                            <i className="bi bi-search me-2"></i>

                            Global Search

                        </h4>

                    </div>

                    <div className="card-body">

                        <div className="row mb-4">

                            <div className="col-md-10">

                                <input

                                    type="text"

                                    className="form-control"

                                    placeholder="Search Students, Staff, Rooms, Events, Notices..."

                                    value={query}

                                    onChange={(e) =>
                                        setQuery(e.target.value)
                                    }

                                    onKeyDown={handleKeyDown}

                                />

                            </div>

                            <div className="col-md-2">

                                <button

                                    className="btn btn-primary w-100"

                                    onClick={searchData}

                                    disabled={loading}

                                >

                                    {

                                        loading ?

                                        "Searching..."

                                        :

                                        <>

                                            <i className="bi bi-search me-2"></i>

                                            Search

                                        </>

                                    }

                                </button>

                            </div>

                        </div>

                        {

                            error &&

                            <div className="alert alert-danger">

                                {error}

                            </div>

                        }

                        {

                            loading &&

                            <div className="text-center my-5">

                                <div className="spinner-border text-primary"></div>

                                <h5 className="mt-3">

                                    Searching...

                                </h5>

                            </div>

                        }

                        {

                            !loading && Object.keys(results).length > 0 &&

                            <>
                            {/* Students */}

{
    results.students?.length > 0 &&

    <div className="card mb-4 shadow-sm">

        <div className="card-header bg-success text-white">

            Students

            <span className="badge bg-light text-dark float-end">

                {results.students.length}

            </span>

        </div>

        <div className="list-group list-group-flush">

            {

                results.students.map(student => (

                    <Link

                        key={student.id}

                        to={`/students/${student.id}`}

                        className="list-group-item list-group-item-action"

                    >

                        <strong>

                            {student.name}

                        </strong>

                        <br />

                        <small>

                            {student.email}

                        </small>

                    </Link>

                ))

            }

        </div>

    </div>

}

{/* Staff */}

{
    results.staff?.length > 0 &&

    <div className="card mb-4 shadow-sm">

        <div className="card-header bg-info text-white">

            Staff

            <span className="badge bg-light text-dark float-end">

                {results.staff.length}

            </span>

        </div>

        <div className="list-group list-group-flush">

            {

                results.staff.map(staff => (

                    <Link

                        key={staff.id}

                        to={`/staff/${staff.id}`}

                        className="list-group-item list-group-item-action"

                    >

                        <strong>

                            {staff.name}

                        </strong>

                        <br />

                        <small>

                            {staff.department}

                        </small>

                    </Link>

                ))

            }

        </div>

    </div>

}

{/* Rooms */}

{
    results.rooms?.length > 0 &&

    <div className="card mb-4 shadow-sm">

        <div className="card-header bg-warning">

            Rooms

            <span className="badge bg-dark float-end">

                {results.rooms.length}

            </span>

        </div>

        <div className="list-group list-group-flush">

            {

                results.rooms.map(room => (

                    <Link

                        key={room.id}

                        to={`/rooms/${room.id}`}

                        className="list-group-item list-group-item-action"

                    >

                        <strong>

                            Room {room.room_number}

                        </strong>

                        <br />

                        <small>

                            Capacity: {room.capacity}

                        </small>

                    </Link>

                ))

            }

        </div>

    </div>

}

{/* Events */}

{
    results.events?.length > 0 &&

    <div className="card mb-4 shadow-sm">

        <div className="card-header bg-danger text-white">

            Events

            <span className="badge bg-light text-dark float-end">

                {results.events.length}

            </span>

        </div>

        <div className="list-group list-group-flush">

            {

                results.events.map(event => (

                    <Link

                        key={event.id}

                        to={`/events/${event.id}`}

                        className="list-group-item list-group-item-action"

                    >

                        <strong>

                            {event.title}

                        </strong>

                        <br />

                        <small>

                            {event.date}

                        </small>

                    </Link>

                ))

            }

        </div>

    </div>

}

{/* Notices */}

{
    results.notices?.length > 0 &&

    <div className="card mb-4 shadow-sm">

        <div className="card-header bg-secondary text-white">

            Notices

            <span className="badge bg-light text-dark float-end">

                {results.notices.length}

            </span>

        </div>

        <div className="list-group list-group-flush">

            {

                results.notices.map(notice => (

                    <Link

                        key={notice.id}

                        to={`/notices/${notice.id}`}

                        className="list-group-item list-group-item-action"

                    >

                        <strong>

                            {notice.title}

                        </strong>

                    </Link>

                ))

            }

        </div>

    </div>

}

{/* Complaints */}

{
    results.complaints?.length > 0 &&

    <div className="card mb-4 shadow-sm">

        <div className="card-header bg-dark text-white">

            Complaints

            <span className="badge bg-light text-dark float-end">

                {results.complaints.length}

            </span>

        </div>

        <div className="list-group list-group-flush">

            {

                results.complaints.map(complaint => (

                    <Link

                        key={complaint.id}

                        to={`/complaints/${complaint.id}`}

                        className="list-group-item list-group-item-action"

                    >

                        <strong>

                            {complaint.title}

                        </strong>

                        <br />

                        <span className="badge bg-warning text-dark">

                            {complaint.status}

                        </span>

                    </Link>

                ))

            }

        </div>

    </div>

}

{

    Object.values(results).every(

        item => Array.isArray(item) && item.length === 0

    ) &&

    <div className="alert alert-warning text-center">

        <i className="bi bi-search me-2"></i>

        No matching records found.

    </div>

}

                        </>

                    }

                </div>

            </div>
        </div>
        </Layout>

    );
    

}

export default Search;

                            