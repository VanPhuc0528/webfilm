import "./Login.css"
import { useState } from "react";

export default function Login(){
    
  const [form,setForm] = useState({
    username:"",
    password:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      const res = await fetch(
        `http://localhost:3001/users?username=${form.username}&password=${form.password}`
      );

      const data = await res.json();

      if(data.length === 0){
        alert("Sai tài khoản hoặc mật khẩu!");
        return;
      }

      const user = data[0];

      // lưu user đã login
      localStorage.setItem("user", JSON.stringify(user));

      // reload header
      window.location.href = "/";

    }catch{
      alert("Server chưa chạy");
    }
  }

  return(
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Đăng Nhập</h2>

        <input type="text" name="username" placeholder="Tên đăng nhập" onChange={handleChange}/>
        <input type="password" name="password" placeholder="Mật khẩu" onChange={handleChange}/>

        <button type="submit" className="button-login">Đăng Nhập</button>

        <p>Bạn chưa có tài khoản? <a href="/register">Đăng ký</a></p>
      </form>
    </div>
  );
}