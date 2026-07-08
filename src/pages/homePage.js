//Atividade: Refatorar para ser a pagina inicial pós login com os posts e criar post
import './main.css';
import { useState } from "react";
import axios from "axios";

function HomePage() {

    const [post, setPost] = useState('');

    const manipularPost = (e) => {
        setPost(e.target.value);
    }

    const criarPost = async () => {
        try {
            await axios.post("http://localhost:5000/posts", {
                post: post
            });

            alert("Post criado com sucesso!");
            setPost('');
        } catch (e) {
            console.log(e);
        }
    }
    return (
      <div className="grid-container">
        <header className="header"></header>

        <aside className="sidebar">
            Menu Lateral
        </aside>

        <main className="content">
            <h2>Posts</h2>

            <textarea
                value={post}
                onChange={manipularPost}
                placeholder="Digite seu post"
            />
            <br />

            <button onClick={criarPost}>
                Criar Post
            </button>

        </main>

      </div>
    );
}

export default HomePage;