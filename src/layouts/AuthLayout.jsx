import { Outlet } from "react-router-dom";
import image from "../assets/login.jpg";

export default function AuthLayout() {
  return (
    <div className="auth">
      <div className="left"><Outlet /></div>
      <div className="right">
        <img src={image} alt="" />
        <h2>Start Your Journey</h2>
        <p>Join thousands of creators sharing their stories on Blogify</p>
      </div>
    </div>
  );
}