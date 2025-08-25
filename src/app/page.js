// app/page.js
"use client";

import React from "react";
import { Row, Col, Card } from "antd";

export default function Page() {
  // Array kolom dengan teks dan span
  const columns = [
    { text: "Menu", span: 6 },
    { text: "Content", span: 12 },
    { text: "Sidebar", span: 6 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ant Design Grid Basic Example (Loop Render)</h1>
      <Row gutter={[16, 16]}>
        {columns.map((col, index) => (
          <Col key={index} span={col.span}>
            <Card style={{ textAlign: "center" }}>{col.text}</Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
