//Atividade: criar pagina de vagas, seguindo identidade visual do site
import "./vagas.css";

function Vagas() {
    return (
        <div className="container">

            <h1>Vagas</h1>

            <div className="vaga">
                <h2>Auxiliar de Produção</h2>
                <p>Local: São Paulo</p>
                <p>Salário: R$ 2.100,00</p>
                <button>Candidatar</button>
            </div>

            <div className="vaga">
                <h2>Motorista</h2>
                <p>Local: Campinas</p>
                <p>Salário: R$ 2.800,00</p>
                <button>Candidatar</button>
            </div>

            <div className="vaga">
                <h2>Estágio TI</h2>
                <p>Local: Belo Horizonte</p>
                <p>Bolsa: R$ 1.500,00</p>
                <button>Candidatar</button>
            </div>

        </div>
    );
}

export default Vagas;