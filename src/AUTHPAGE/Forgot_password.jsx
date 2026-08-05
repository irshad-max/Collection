import { useForm } from "react-hook-form";
import {Link} from "react-router-dom"
const Forgot_password = () => {
  const { register, handlesubmit } = useForm();
  return (
    <>
      <div className="forgot_containers">
        <div className="Logo"></div>
        <div className="welcome_greeting">
          <p>Forgot Password</p>
        </div>
        <form className="Forgot_Form">
          <label>Enter your Email for verification</label>
          <br />
          <input type="email" placeholder="ENTER YOUR EMAIL" />
          <input type="submit" value="Verify" />
        </form>
        <p>
          Back to Login?
          <Link to="/">Login</Link>
        </p>
      </div>
    </>
  );
};
export default Forgot_password;
