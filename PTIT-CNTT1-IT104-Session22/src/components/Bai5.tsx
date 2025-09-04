import React from "react";
import { Alert } from "antd";

const Bai5: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 400, margin: "50px auto" }}>
      <Alert
        message="Thêm tài khoản thành công."
        type="success"
        showIcon={false}
        closable
      />
      <Alert
        message="Thêm mới tài khoản thất bại."
        type="error"
        showIcon={false}
        closable
      />
      <Alert
        message="Tên không được để trống."
        type="warning"
        showIcon={false}
        closable
      />
    </div>
  );
};

export default Bai5;
