
import { useState } from "react";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "https://pokeapi.co/api/v2";

function App() {
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function pesquisar(event) {
    event.preventDefault();

    const nome = busca.trim().toLowerCase();

    if (!nome) {
      setErro("Digite o nome ou número de um Pokémon.");
      return;
    }

    setCarregando(true);
    setErro("");
    setPokemon(null);

    try {
      const resposta = await fetch(
        `${API}/pokemon/${encodeURIComponent(nome)}`
      );

      if (!resposta.ok) {
        throw new Error("Pokémon não encontrado.");
      }

      const dados = await resposta.json();
      setPokemon(dados);
    } catch (error) {
      setErro(error.message || "Não foi possível consultar a API.");
    } finally {
      setCarregando(false);
    }
  }

  const imagem =
    pokemon?.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon?.sprites?.front_default;

  return (
    <div className="app">
      <header>
        <h1>Pokédex <span>ETEC</span></h1>
        <p>Explore o universo Pokémon</p>
      </header>

      <main>
        <section className="pesquisa">
          <h2>Encontre seu Pokémon</h2>
          <p>Digite um nome ou número para pesquisar.</p>

          <form onSubmit={pesquisar}>
            <input
              type="text"
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Ex: Pikachu ou 25"
              aria-label="Nome ou número do Pokémon"
            />
            <button type="submit" disabled={carregando}>
              {carregando ? "Buscando..." : "Pesquisar"}
            </button>
          </form>
        </section>

        {erro && <p className="erro">{erro}</p>}

        {pokemon && (
          <section className="resultado">
            <div className="imagem">
              {imagem ? (
                <img src={imagem} alt={pokemon.name} />
              ) : (
                <p>Imagem indisponível</p>
              )}
            </div>

            <div className="informacoes">
              <span className="numero">
                Nº {String(pokemon.id).padStart(3, "0")}
              </span>

              <h2>{pokemon.name}</h2>

              <div className="tipos">
                {pokemon.types.map((item) => (
                  <span key={item.type.name}>
                    {item.type.name}
                  </span>
                ))}
              </div>

              <div className="dados">
                <div>
                  <strong>{pokemon.height / 10} m</strong>
                  <small>Altura</small>
                </div>

                <div>
                  <strong>{pokemon.weight / 10} kg</strong>
                  <small>Peso</small>
                </div>
              </div>

              <h3>Habilidades</h3>

              <div className="habilidades">
                {pokemon.abilities.map((item) => (
                  <span key={item.ability.name}>
                    {item.ability.name}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {!pokemon && !erro && !carregando && (
          <section className="inicial">
            <span>⚡</span>
            <p>Sua próxima descoberta começa aqui!</p>
          </section>
        )}
      </main>

      <footer>
        <p>Projeto acadêmico ETEC | Dados fornecidos pela PokéAPI</p>
      </footer>
    </div>
  );
}

export default App;
