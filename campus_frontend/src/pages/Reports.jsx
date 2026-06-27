import React from "react";
import axios from "axios";
import { saveAs } from "file-saver";
import Layout from "../components/Layout";

function Reports() {

    const token = localStorage.getItem("access");

    const downloadFile = async (url, filename) => {

        try {

            const response = await axios.get(

                url,

                {

                    responseType: "blob",

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            saveAs(

                response.data,

                filename

            );

        }

        catch (error) {

            console.log(error);

            alert("Unable to download report.");

        }

    };

    return (

        <Layout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">

                            <i className="bi bi-file-earmark-bar-graph me-2"></i>

                            Reports & Export

                        </h3>

                    </div>

                    <div className="card-body">

                        <div className="row">

                            {/* Student Report */}

                            <div className="col-md-6 mb-4">

                                <div className="card border-danger h-100 shadow-sm">

                                    <div className="card-body">

                                        <h5>

                                            <i className="bi bi-file-earmark-pdf text-danger me-2"></i>

                                            Student Report

                                        </h5>

                                        <p className="text-muted">

                                            Generate complete student report in PDF format.

                                        </p>

                                        <button

                                            className="btn btn-danger"

                                            onClick={() =>

                                                downloadFile(

                                                    "http://127.0.0.1:8000/api/reports/students/pdf/",

                                                    "Student_Report.pdf"

                                                )

                                            }

                                        >

                                            Download PDF

                                        </button>

                                    </div>

                                </div>

                            </div>

                            {/* Attendance Report */}

                            <div className="col-md-6 mb-4">

                                <div className="card border-danger h-100 shadow-sm">

                                    <div className="card-body">

                                        <h5>

                                            <i className="bi bi-file-earmark-pdf text-danger me-2"></i>

                                            Attendance Report

                                        </h5>

                                        <p className="text-muted">

                                            Download attendance records as PDF.

                                        </p>

                                        <button

                                            className="btn btn-danger"

                                            onClick={() =>

                                                downloadFile(

                                                    "http://127.0.0.1:8000/api/reports/attendance/pdf/",

                                                    "Attendance_Report.pdf"

                                                )

                                            }

                                        >

                                            Download PDF

                                        </button>

                                    </div>

                                </div>

                            </div>

                            {/* Hostel Occupancy */}

                            <div className="col-md-6 mb-4">

                                <div className="card border-danger h-100 shadow-sm">

                                    <div className="card-body">

                                        <h5>

                                            <i className="bi bi-file-earmark-pdf text-danger me-2"></i>

                                            Hostel Occupancy Report

                                        </h5>

                                        <p className="text-muted">

                                            View room occupancy and availability report.

                                        </p>

                                        <button

                                            className="btn btn-danger"

                                            onClick={() =>

                                                downloadFile(

                                                    "http://127.0.0.1:8000/api/reports/hostel/pdf/",

                                                    "Hostel_Report.pdf"

                                                )

                                            }

                                        >

                                            Download PDF

                                        </button>

                                    </div>

                                </div>

                            </div>
                                                        {/* Event Registration Report */}

                            <div className="col-md-6 mb-4">

                                <div className="card border-success h-100 shadow-sm">

                                    <div className="card-body">

                                        <h5>

                                            <i className="bi bi-file-earmark-excel text-success me-2"></i>

                                            Event Registration Report

                                        </h5>

                                        <p className="text-muted">

                                            Export all event registrations to Excel.

                                        </p>

                                        <button

                                            className="btn btn-success"

                                            onClick={() =>

                                                downloadFile(

                                                    "http://127.0.0.1:8000/api/reports/event-registration/excel/",

                                                    "Event_Registration_Report.xlsx"

                                                )

                                            }

                                        >

                                            Download Excel

                                        </button>

                                    </div>

                                </div>

                            </div>

                            {/* Leave Report */}

                            <div className="col-md-6 mb-4">

                                <div className="card border-success h-100 shadow-sm">

                                    <div className="card-body">

                                        <h5>

                                            <i className="bi bi-file-earmark-excel text-success me-2"></i>

                                            Leave Report

                                        </h5>

                                        <p className="text-muted">

                                            Export all leave requests to Excel.

                                        </p>

                                        <button

                                            className="btn btn-success"

                                            onClick={() =>

                                                downloadFile(

                                                    "http://127.0.0.1:8000/api/reports/leave/excel/",

                                                    "Leave_Report.xlsx"

                                                )

                                            }

                                        >

                                            Download Excel

                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                        <div className="alert alert-info mt-3">

                            <h5>

                                <i className="bi bi-info-circle me-2"></i>

                                Available Reports

                            </h5>

                            <ul className="mb-0">

                                <li>

                                    Student Report (PDF)

                                </li>

                                <li>

                                    Attendance Report (PDF)

                                </li>

                                <li>

                                    Hostel Occupancy Report (PDF)

                                </li>

                                <li>

                                    Event Registration Report (Excel)

                                </li>

                                <li>

                                    Leave Report (Excel)

                                </li>

                            </ul>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default Reports;