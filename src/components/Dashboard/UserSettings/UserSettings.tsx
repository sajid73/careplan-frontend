import React from "react";
import "./UserSettings.scss";

const UserSettings = () => {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    // console.log(e.target.firstname.value);
    // console.log(e.target.lastname.value);
  };
  return (
    <div className="usersettings">
      <div>
        <form onSubmit={handleSubmit}>
          <table className="usersettings-basics">
            <tbody>
              <tr>
                <td>
                  <label htmlFor="firstname">First Name</label>
                </td>
                <td>
                  <input type="text" name="firstname" />
                </td>
              </tr>
              <tr>
                <td>
                  <label htmlFor="lastname">Last Name</label>
                </td>
                <td>
                  <input type="text" name="lastname" />
                </td>
              </tr>
            </tbody>
          </table>
          <input type="submit" value="submit" />
        </form>
      </div>
      <div className="usersettings-changepass">
        <h3 className="muted">Change password</h3>
        <label>
          Current Password
          <input type="password" name="current-pass" id="current-pass" />
        </label>
        <br />
        <label>
          New Password
          <input type="password" name="new-pass" id="new-pass" />
        </label>
        <br />
        <label>
          Re-Type Password
          <input type="password" name="retype-pass" id="retype-pass" />
        </label>
        <br />
        <p className="muted">Can&apos;t remember your current password?</p>
        <p id="link">Reset Password By Email</p>
      </div>
    </div>
  );
};

export default UserSettings;
