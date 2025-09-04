import React from "react";
import { Select } from "antd";

const { Option } = Select;

const Bai4: React.FC = () => {

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 50 }}>
      <Select
        defaultValue="Nguyễn Văn Nam"
        style={{ width: 200 }}
      >
        <Option value="setting">Cài đặt</Option>
        <Option value="changepass">Đổi mật khẩu</Option>
        <Option value="logout">Đăng xuất</Option>
      </Select>
    </div>
  );
};

export default Bai4;
