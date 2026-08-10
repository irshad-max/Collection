import { useForm } from "react-hook-form";
import {Link} from "react-router-dom"
const Forgot_password = () => {
  const { register, handlesubmit } = useForm();
  return (
    <>
      <div className="forgot_containers">
        <div className="Logo"><img src="/photo/logo.png" alt="logo" /></div>
        <div className="welcome_greeting_card">
          <p>Forgot Password</p>
        </div>
        <form className="Forgot_Form">
          <p>Enter your <span>Email for verification</span></p>
          <br />
          <input type="email" placeholder="ENTER YOUR EMAIL" />
           <button className="submit">verify</button>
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
