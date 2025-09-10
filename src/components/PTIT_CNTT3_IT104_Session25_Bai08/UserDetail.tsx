import React from "react";
import { users } from "./ListUser";
import { useParams, Link } from "react-router-dom";

export default function UserDetail() {
  const param = useParams();
  const result = users.find((item: any) => item.id === Number(param.id));

  if (!result) {
    return <div>User not found</div>;
  }

  return (
    <div style={{ margin: "20px" }}>
      <h2>Thông tin chi tiết</h2>
      <div style={{ border: "1px solid #ccc", padding: "10px", width: "250px" }}>
        <p>
          <b>Id:</b> {result.id}
        </p>
        <p>
          <b>UserName:</b> {result.name}
        </p>
        <p>
          <b>Email:</b> {result.email}
        </p>
        <p>
          <b>Address:</b> {result.address}
        </p>
      </div>
      <Link to="/">
        <button style={{ marginTop: "10px" }}>Quay lại danh sách</button>
      </Link>
    </div>
  );
}
