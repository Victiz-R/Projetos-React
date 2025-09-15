import { useEffect, useState } from "react";
import axios from "axios";
import "./PedidosFeitos.css";

export function PedidosFeitos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reservas, setReserva] = useState([]);
  const [error, setError] = useState(null);
const token = localStorage.getItem("token");
  // Função para formatar data
  const formatarData = (dataString) => {
    if (!dataString) return "";

    if (dataString.includes("T") || dataString.includes("Z")) {
      const data = new Date(dataString);
      const dia = String(data.getDate()).padStart(2, "0");
      const mes = String(data.getMonth() + 1).padStart(2, "0");
      const ano = data.getFullYear();
      return `${dia}/${mes}/${ano}`;
    }

    if (dataString.includes("-")) {
      const [ano, mes, dia] = dataString.split("-");
      return `${dia}/${mes}/${ano}`;
    }

    return dataString;
  };

  // Função para formatar hora
  const formatarHora = (horaString) => {
    if (!horaString) return "";
    return horaString.substring(0, 5);
  };

  // Buscar pedidos e reservas
  useEffect(() => {
    

    if (!token) {
      setError("Token não encontrado. Faça login novamente.");
      setLoading(false);
      return;
    }

    const fetchPedidos = axios.get("http://localhost:3001/api/pedidos", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const fetchReservas = axios.get("http://localhost:3001/api/reservations", {
      headers: { Authorization: `Bearer ${token}` },
    });

    Promise.all([fetchPedidos, fetchReservas])
      .then(([pedidosRes, reservasRes]) => {
        setPedidos(pedidosRes.data);
        setReserva(reservasRes.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao carregar dados:", error);
        setError(error.response?.data?.message || "Erro ao carregar dados");
        setLoading(false);
      });
  }, []);

  // Função deletar pedido
  const deletarPedido = async (idpedidos) => {
    if (!window.confirm("Tem certeza que deseja excluir este pedido?")) return;

    try {
      await axios.delete(`http://localhost:3001/api/pedidos/${idpedidos}`,{
      headers:{
        Authorization: `Bearer ${token}`,
      },
      });
      setPedidos((prev) => prev.filter((pedido) => pedido.idpedidos !== idpedidos));
    } catch (err) {
      console.error(err);
    }
  };

  // Função deleter reservas
  const deletarReserva = async (idreserva) => {
    if (!window.confirm("Tem certeza que deseja excluir essa reserva?")) return;

    try{
      await axios.delete(`http://localhost:3001/api/reserva/${idreserva}`,{
        headers:{
          Authorization: `Bearer ${token}`,
        },
      });
      setReserva((prev) => prev.filter((reserva) => reserva.idreserva !== idreserva));
    } catch (err){
      console.error(err);
    }
  };
 // Função enviar notificação para whatsapp de pedidos
  const enviarWhatsapp  = async(idpedidos) =>{
    console.log('ID do pedido:', idpedidos);
    try{
        const res = await axios.get(`http://localhost:3001/api/pedidos/${idpedidos}/enviarWhatsapp` ,{
        headers:{
            Authorization: `Bearer ${token}`,
        },
        });
        window.open(res.data.url, "_blank");
    }catch (err){
        console.error("Erro ao enviar Pedido para WhatsApp", err);
    }

  }

  // Função enviar notificação para whatsapp de reservas
  const enviarWhatsappReserva = async(idreserva) =>{
    console.log('ID da reserva:', idreserva);
    try{
        const res = await axios.get(`http://localhost:3001/api/reserva/${idreserva}/enviarWhatsapp` ,{
        headers:{
            Authorization: `Bearer ${token}`,
        },
        });
        window.open(res.data.url, "_blank");
    }catch (err){
        console.error("Erro ao enviar Reserva para WhatsApp", err);
    }

  }

  if (loading) return <div>Carregando pedidos...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div id="tableUsers">
      <h2>Pedidos Feitos!</h2>
      {pedidos.length === 0 ? (
        <p>Nenhum pedido encontrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome:</th>
              <th>Localização:</th>
              <th>Telefone:</th>
              <th>Pedido:</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.idpedidos}>
                <td>{pedido.idpedidos}</td>
                <td>{pedido.nome}</td>
                <td>{pedido.localizacao}</td>
                <td>{pedido.telefone}</td>
                <td>{pedido.pedido}</td>
                <td className="actions">
                  <button onClick={() => deletarPedido(pedido.idpedidos)}>
                    Feito
                  </button>
                  <button onClick={() => enviarWhatsapp(pedido.idpedidos)}>
                    notificar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div id="tableReserva">
        <h2>Reservas</h2>
        {reservas.length === 0 ? (
          <p>Nenhuma reserva encontrada.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Data</th>
                <th>Horario</th>
                <th>Pessoas</th>
                <th>Mesa</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((reserva, index) => (
                <tr key={index}>
                  <td>{reserva.nomeReserva}</td>
                  <td>{formatarData(reserva.data)}</td>
                  <td>{formatarHora(reserva.hora)}</td>
                  <td>{reserva.pessoa}</td>
                  <td>{reserva.mesa}</td>
                  <td className="actions">
                  <button onClick={() => deletarReserva(reserva.idreserva)}>
                    Feito
                  </button>
                  <button onClick={() => enviarWhatsappReserva(reserva.idreserva)}>
                    notificar
                  </button>
                </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default PedidosFeitos;
