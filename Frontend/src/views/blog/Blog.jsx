import React, { useEffect, useState } from "react";
import { Container, Image, Form, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import BlogAuthor from "../../components/blog/blog-author/BlogAuthor";
import BlogLike from "../../components/likes/BlogLike";
import "./styles.css";
const Blog = props => {
  const [blog, setBlog] = useState({});
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${process.env.REACT_APP_SERVERURL}/blogPosts/${id}`
        );

        if (!response.ok) {
          throw new Error("Post non trovato");
        }

        const post = await response.json();

        setBlog(post);
        const commentsResponse = await fetch(
          `${process.env.REACT_APP_SERVERURL}/blogPosts/${id}/comments`
        );

        const commentsData = await commentsResponse.json();

        setComments(commentsData);

      } catch (err) {
        console.error(err);
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, navigate]);
  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.REACT_APP_SERVERURL}/blogPosts/${id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: commentName,
            comment: commentText,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Errore inserimento commento");
      }

      const updatedComments = await response.json();

      setComments(updatedComments);

      setCommentName("");
      setCommentText("");

    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <div>loading</div>;
  } else {
    return (
      <div className="blog-details-root">
        <Container>
          <Image className="blog-details-cover" src={blog.cover} fluid />
          <h1 className="blog-details-title">{blog.title}</h1>

          <div className="blog-details-container">
            <div className="blog-details-author">
              <BlogAuthor {...blog.author} />
            </div>
            <div className="blog-details-info">
              <div>{blog.createdAt}</div>
              <div>{`lettura da ${blog.readTime.value} ${blog.readTime.unit}`}</div>
              <div
                style={{
                  marginTop: 20,
                }}
              >
                <BlogLike defaultLikes={["123"]} onChange={console.log} />
              </div>
            </div>
          </div>

          <div
            dangerouslySetInnerHTML={{
              __html: blog.content,
            }}
          ></div>

          <hr />

          <h3>Commenti</h3>

          <Form onSubmit={handleCommentSubmit}>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Il tuo nome"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Scrivi un commento..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
            </Form.Group>

            <Button variant="dark" type="submit">
              Invia commento
            </Button>
          </Form>

          <div className="mt-4">
            {comments.map((comment) => (
              <div
                key={comment._id}
                style={{
                  borderBottom: "1px solid #ddd",
                  paddingBottom: "10px",
                  marginBottom: "10px",
                }}
              >
                <strong>{comment.name}</strong>
                <p>{comment.comment}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    );
  }
};

export default Blog;
