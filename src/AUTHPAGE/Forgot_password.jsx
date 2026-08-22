import { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
const Forgot_password = () => {
  //state management
  const [email, setemail] = useState("");
  const UseNavigate = useNavigate()
  //function management
  const onSubmit = async (e) => {
    e.preventDefault()
    if(email){
      console.log(email)
      UseNavigate("/otp")
    }
  }
  return (
    <>
      <div className="forgot_containers">
        <div className="Logo">
          <img src="/photo/logo.png" alt="logo" />
        </div>
        <div className="welcome_greeting_card">
          <p>Forgot Password</p>
        </div>
        <form className="Forgot_Form" onSubmit={onSubmit}>
          <p>
            Enter your <span>Email for verification</span>
          </p>
          <br />
          <input
            type="email"
            placeholder="ENTER YOUR EMAIL"
            onChange={(e) => setemail(e.target.value)}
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
export default Forgot_password;
