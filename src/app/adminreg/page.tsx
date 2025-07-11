'use state';

function AdminReg(){
    return(
        <div>
            <h1>Admin Registration</h1>
            <form>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" name="username" required />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <div>
                    <label htmlFor="retypePassword">Retype Password:</label>
                    <input type="password" id="retypePassword" name="retypePassword" required />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default AdminReg;