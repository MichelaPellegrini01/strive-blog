import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import BlogAuthor from "../blog-author/BlogAuthor";
import "./styles.css";

const BlogItem = (props) => {
  const { title, cover, author, _id } = props;

  const handleDelete = async (e) => {
    e.preventDefault();

    const conferma = window.confirm(
      "Vuoi eliminare questo articolo?"
    );

    if (!conferma) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.REACT_APP_SERVERURL}/blogPosts/${_id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Eliminazione non riuscita");
      }

      alert("Articolo eliminato con successo!");

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Errore durante l'eliminazione");
    }
  };

  return (
    <Card className="blog-card">
      <Link to={`/blog/${_id}`} className="blog-link">
        <Card.Img variant="top" src={cover} className="blog-cover" />

        <Card.Body>
          <Card.Title>{title}</Card.Title>
        </Card.Body>
      </Link>

      <Card.Footer>
        <BlogAuthor {...author} />

        <div className="d-flex gap-2 mt-3">
          <Link to={`/new?id=${_id}`}>
            <Button variant="warning" size="sm">
              Modifica
            </Button>
          </Link>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
          >
            Elimina
          </Button>
        </div>
      </Card.Footer>
    </Card>
  );
};

export default BlogItem;