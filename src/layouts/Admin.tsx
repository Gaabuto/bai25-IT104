import React from 'react' 
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function Admin() {
  const navigate = useNavigate()
  return (
    <div>
      <h1>Trang Admin</h1>
      <NavLink to={"/admin/user"}>Quản lý người dùng</NavLink>
      <NavLink to={"/admin/product"}>Quản lý sản phẩm</NavLink>
      <NavLink to={"/admin/order"}>Quản lý hóa đơn</NavLink>
      <br />
      <button onClick={() => {
        navigate("/admin/login")
      }}> Login</button>
      <hr />
      <Outlet></Outlet>
    </div>
  )
}
