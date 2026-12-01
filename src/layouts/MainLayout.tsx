import { Link, Outlet } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';

function MainLayout() {
    return (
        <>
            <nav className="navbar navbar-expand-lg border-bottom">
                <div className="container">
                    <Link className="navbar-brand fw-bold" to="/">
                        Mi App
                    </Link>

                    <div className="d-flex align-items-center gap-3">
                        <Link className="nav-link" to="/">
                            Inicio
                        </Link>

                        <Link className="nav-link" to="/about">
                            Acerca de
                        </Link>

                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            <main>
                <Outlet />
            </main>
        </>
    );
}

export default MainLayout;