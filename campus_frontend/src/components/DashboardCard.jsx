import { Link } from "react-router-dom";

function DashboardCard({

    title,
    value,
    icon,
    color,
    link

}) {

    const card = (

        <div
            className="card border-0 shadow-sm"
            style={{
                borderRadius: "15px",
                cursor: "pointer",
                transition: "0.3s",
                overflow: "hidden"
            }}

            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                    "0 12px 25px rgba(0,0,0,0.15)";
            }}

            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                    "0 .125rem .25rem rgba(0,0,0,.075)";
            }}

        >

            <div
                className="card-body d-flex justify-content-between align-items-center"
            >

                <div>

                    <h6
                        className="text-muted mb-2"
                    >
                        {title}
                    </h6>

                    <h2
                        className="fw-bold"
                    >
                        {value}
                    </h2>

                </div>

                <div
                    style={{
                        width: "65px",
                        height: "65px",
                        borderRadius: "50%",
                        backgroundColor: color,
                        color: "white",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontSize: "30px"
                    }}
                >

                    <i className={icon}></i>

                </div>

            </div>

        </div>

    );

    if (link) {

        return (

            <Link
                to={link}
                style={{
                    textDecoration: "none",
                    color: "inherit"
                }}
            >

                {card}

            </Link>

        );

    }

    return card;

}

export default DashboardCard;