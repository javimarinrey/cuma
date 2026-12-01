function Monitor() {
    return (
        <div className="container py-4">

            <select className="form-select" aria-label="Default select example">
                <option selected>Open this select menu</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
            </select>

            <div className="form-check">
                <input className="form-check-input" type="checkbox" value="" id="checkDefault"/>
                <label className="form-check-label" htmlFor="checkDefault">Enviar Notificación</label>
            </div>
        </div>
    );
}

export default Monitor;