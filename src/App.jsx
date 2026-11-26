import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Lista from "./components/Lista";

function App() {
  const tecnologias = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <>
      <Header />
      <main>
        <Card
          titulo="Aprendendo React"
          descricao="React uma biblioteca JavaScript utilizada para criar interfaces de usuario."
        />

        <h2>Tecnologias que estou estudando:</h2>
        <Lista itens={tecnologias} />
      </main>
      <Footer />
    </>
  );
}

export default App;
