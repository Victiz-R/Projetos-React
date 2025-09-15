import { useState } from "react";
import axios from "axios";
import "./pedidos.css"
import { AutoCompleteUsuario } from "../../AutoCompleteUsuario";

export function PagPedidos() {
  const [nome, setNome] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [telefone, setTelefone] = useState("");
  const [pedido, setPedido] = useState("");

  const enviarPedido = async () => {
    if (!nome || !localizacao || !telefone || !pedido) {
      alert("Por favor, preencha todos os campos.");
      return;
    }
    try {
      await axios.post("http://localhost:3001/api/orders", {
        nome,
        localizacao,
        telefone,
        pedido,
      });
      alert("Pedido feito com sucesso!");
      setNome(""); setLocalizacao(""); setTelefone(""); setPedido("");
    } catch (error) {
      alert("Erro ao fazer o pedido");
      console.error(error);
    }
  };

  return (
    <form className="formPedidos">
      <h2>Faça seu pedido!</h2>

      {/* Esse componente preenche os dados automaticamente */}
      <AutoCompleteUsuario
        setNome={setNome}
        setLocalizacao={setLocalizacao}
        setTelefone={setTelefone}
      />

      <label>Nome:</label>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite seu nome"
      />

      <label>Localização:</label>
      <input
        type="text"
        value={localizacao}
        onChange={(e) => setLocalizacao(e.target.value)}
        placeholder="Digite seu endereço"
      />

      <label>Telefone:</label>
      <input
        type="tel"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
        placeholder="Digite seu telefone"
      />

      <label>Pedido:</label>
      <textarea
        value={pedido}
        onChange={(e) => setPedido(e.target.value)}
        placeholder="Digite seu pedido"
      ></textarea>

      <button type="button" onClick={enviarPedido}>Enviar Pedido</button>
    </form>
  );
}
export default PagPedidos;