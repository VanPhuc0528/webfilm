import "./Register.css"
import { useState } from "react";

export default function Register(){

  const [form,setForm] = useState({
    username:"",
    email:"",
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
      const res = await fetch("http://localhost:3001/users",{
        method:"POST",
        headers:{ "Content-Type":"application/json"},
        body: JSON.stringify(form)
      });

      if(!res.ok) throw new Error();

      const data = await res.json();
      console.log(data);

      alert("Đăng ký thành công!");

    }catch{
      alert("Server lỗi hoặc chưa chạy");
    }
  }

  return(
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Đăng Ký</h2>
        <input type="text" name="username" placeholder="Tên đăng nhập" onChange={handleChange}/>
        <input type="email" name="email" placeholder="Email" onChange={handleChange}/>
        <input type="password" name="password" placeholder="Mật khẩu" onChange={handleChange}/>
        <button type="submit" className="button-register">Đăng Ký</button>
        <p>Bạn đã có tài khoản? <a href="/login">Đăng nhập</a></p>
      </form>
    </div>
  );
}