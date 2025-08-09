'use state';

function AdminReg(){
    return(
        <div>
            <h1>Admin Registration</h1>
            <form>

                <div>
                    <label htmlFor="retypePassword">Retype Password:</label>
                    <input type="password" id="retypePassword" name="retypePassword" required />
                </div>
                <button type="submit">Register</button>
            </form>
            <span >Hello</span>
        </div>
    )
}

export default AdminReg;