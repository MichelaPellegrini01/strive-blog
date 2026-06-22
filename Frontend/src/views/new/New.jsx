import React, { useCallback, useState, useEffect } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import "./styles.css";
import { convertToRaw } from "draft-js"
import draftToHtml from "draftjs-to-html"
import { useNavigate, useSearchParams } from "react-router-dom";

const NewBlogPost = props => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const postId = searchParams.get("id");
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [authorName, setAuthorName] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [readTimeValue, setReadTimeValue] = useState(1);

  useEffect(() => {
    const fetchPost = async () => {
      if (!postId) return;

      try {
        const response = await fetch(
          `${process.env.REACT_APP_SERVERURL}/blogPosts/${postId}`
        );

        const post = await response.json();

        setTitle(post.title);
        setCategory(post.category);
        setCoverUrl(post.cover);
        setReadTimeValue(post.readTime.value);
        setText(post.content);
      } catch (error) {
        console.error("Errore caricamento post:", error);
      }
    };

    fetchPost();
  }, [postId]);

  const handleChange = useCallback(value => {
    setText(draftToHtml(value));
    console.log(text);
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !text || text.trim() === "<p></p>") {
      alert("Inserire un titolo e un contenuto");
      return;
    }

    const nuovoPost = {
      title: title,
      category: category,
      content: text,
      cover: coverUrl || "https://placehold.co/1000x300",
      readTime: {
        value: Number(readTimeValue),
        unit: "minuti"
      },
      author: {
        name: "Miky Test",
        avatar: "https://cdn-icons-png.flaticon.com/512/847/847969.png"
      }
    };

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        postId
          ? `${process.env.REACT_APP_SERVERURL}/blogPosts/${postId}`
          : `${process.env.REACT_APP_SERVERURL}/blogPosts/`,
        {
          method: postId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(nuovoPost),
        }
      );

      if (response.ok) {

        const savedPost = await response.json()


        alert("Post creato con successo!");
        navigate("/");
      } else {
        const erroreServer = await response.json();
        alert(`Errore del server: ${erroreServer.message || "Impossibile salvare il post"}`);
      }
    } catch (error) {
      console.error("Errore durante la fetch POST:", error);
      alert("Errore di rete: il server backend è acceso?");
    }
  };

  return (
    <Container className="new-blog-container">
      <Form className="mt-5" onSubmit={handleSubmit}>

        <Form.Group controlId="blog-form" className="mt-3">
          <Form.Label>Titolo</Form.Label>
          <Form.Control
            size="lg"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

        </Form.Group>
        <Form.Group controlId="blog-author" className="mt-3">
          <Form.Label>Autore</Form.Label>
          <Form.Control
            size="lg"
            placeholder="Es: test33@gmail.com"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </Form.Group>


        <Form.Group controlId="blog-cover" className="mt-3">
          <Form.Label>URL immagine di copertina</Form.Label>
          <Form.Control
            size="lg"
            type="text"
            placeholder="https://..."
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="blog-readtime" className="mt-3">
          <Form.Label>Tempo di lettura (in minuti)</Form.Label>
          <Form.Control
            size="lg"
            type="number"
            min="1"
            value={readTimeValue}
            onChange={(e) => setReadTimeValue(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="blog-category" className="mt-3">
          <Form.Label>Categoria</Form.Label>
          <Form.Control
            size="lg"
            as="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Lifestyle</option>
            <option>Carriera</option>
            <option>Design</option>
            <option>Tech</option>
            <option>Cucina</option>
            <option>Tips</option>
          </Form.Control>
        </Form.Group>

        <Form.Group controlId="blog-content" className="mt-3">
          <Form.Label>Testo del Blog</Form.Label>

          <Editor value={text} onChange={handleChange} className="new-blog-content" />
        </Form.Group>

        <Form.Group className="d-flex mt-3 justify-content-end">
          <Button type="reset" size="lg" variant="outline-dark">
            Reset
          </Button>
          <Button
            type="submit"
            size="lg"
            variant="dark"
            style={{
              marginLeft: "1em",
            }}
          >
            {postId ? "Aggiorna" : "Invia"}
          </Button>
        </Form.Group>
      </Form>
    </Container>
  );
};

export default NewBlogPost;
