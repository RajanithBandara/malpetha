'use state';

function DashSettings(){
    return(
        <div>
            <h1>Dashboard Settings</h1>
            <form>
                <div>
                    <label htmlFor="theme">Theme:</label>
                    <select id="theme" name="theme">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="notifications">Notifications:</label>
                    <input type="checkbox" id="notifications" name="notifications" />
                </div>
                <button type="submit">Save Settings</button>
            </form>
        </div>
    )
}

export default DashSettings;