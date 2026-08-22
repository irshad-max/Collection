import { useState } from "react";
import { Link } from "react-router-dom";
const Otp_page = () => {
  //state management
  const [otp, setotp] = useState("");
  //function management
  const onSubmit = async (e) => {
    e.preventDefault()
    console.log(otp)
  }
  return (
    <>
      <div className="forgot_containers">
        <div className="Logo">
          <img src="/photo/logo.png" alt="logo" />
        </div>
        <div className="welcome_greeting_card">
          <p>Otp Verification</p>
        </div>
        <form className="Forgot_Form" onSubmit={onSubmit}>
          <p>
            Enter your <span>Otp for verification</span>
          </p>
          <br />
          <input
            type="text"
            placeholder="ENTER YOUR OTP"
            onChange={(e) => setotp(e.target.value)}
          />
          <button className="submit" type="submit">
            verify
          </button>
        </form>
        <p className="link">
          Back to Login?
          <Link to="/">Login</Link>
        </p>
      </div>
    </>
  );
};
export default Otp_page;
