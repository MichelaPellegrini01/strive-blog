import React from "react";
import { Col, Image, Row } from "react-bootstrap";
import "./styles.css";

const BlogAuthor = props => {
  const { name, avatar } = props;
  console.log("AUTHOR:", name);
console.log("AVATAR:", avatar);
  return (
    <Row>
      <Col xs={"auto"} className="pe-0">
        <Image  className="blog-author"
  src={avatar || "https://cdn-icons-png.flaticon.com/512/847/847969.png"}
  roundedCircle />
      </Col>
      <Col>
        <div>di</div>
        <h6>{name}</h6>
      </Col>
    </Row>
  );
};

export default BlogAuthor;
