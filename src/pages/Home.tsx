import {Link} from "react-router-dom";

function Home() {
    return (
        <div className="container py-4">
            <Link to={"/monitor"} className="btn btn-success"><i className="bi bi-plus-lg me-1"></i>Nuevo Monitor</Link>
        </div>
    );
}

export default Home;