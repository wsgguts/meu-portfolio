import "./App.css";
import Botao from "./components/Button";
import ProjetoCard from "./components/ProjetoCard";
const meusProjetos = [
{
titulo: "Web Desing II",
descricao: "Aula 2!",
tecnologias: ["React", "Node.js"],
},
];
function App() {
return (
<div>
<h1>Willian</h1>
<Botao texto="Ver Projetos" variante="primary" />
<div className="grid">
{meusProjetos.map((p) => (
<ProjetoCard key={p.titulo} {...p} />
))}
</div>
</div>
);
}
export default App;