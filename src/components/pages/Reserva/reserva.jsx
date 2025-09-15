import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import './reserva.css';
import { AutoCompleteUsuario } from "../../AutoCompleteUsuario";

export function Reserva() {

  const [nomeReserva, setNomeReserva] = useState("");
  const [dataReserva, setDataReserva] = useState("");
  const [timeReserva, setTimeReserva] = useState("");
  const [guestsReserva, setGuestsReserva] = useState(1);

  const [tables, setTables] = useState([
    { id: 1, available: true, selected: false },
    { id: 2, available: true, selected: false },
    { id: 3, available: true, selected: false },
    { id: 4, available: true, selected: false },
    { id: 5, available: true, selected: false },
    { id: 6, available: true, selected: false },
    { id: 7, available: true, selected: false },
  ]);

  // Função para carregar mesas ocupadas
  const carregarMesasOcupadas = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/reservations/occupied/${dataReserva}`);
      const mesasOcupadas = response.data.mesasOcupadas;
      
      setTables(prevTables => 
        prevTables.map(table => ({
          ...table,
          available: !mesasOcupadas.includes(table.id),
          selected: false
        }))
      );
    } catch (error) {
      console.error('Erro ao carregar mesas ocupadas:', error);
    }
  }, [dataReserva]);

  // useEffect para monitorar mudanças na data
  useEffect(() => {
    if (dataReserva) {
      carregarMesasOcupadas();
    }
  }, [carregarMesasOcupadas, dataReserva]);

  function selectTable(index) {
    setTables(prevTables => {
      const updated = prevTables.map(table => ({ ...table, selected: false }));
      if (updated[index] && updated[index].available) {
        updated[index].selected = true;
      }
      return updated;
    });
  }

  // Transformei handleSubmit em async
  async function handleSubmit(e) {
    e.preventDefault();

    const selectedTable = tables.find(table => table.selected);
    if (!selectedTable) {
      alert("Por favor, selecione uma mesa!");
      return;
    }

    const [ano, mes, dia] = dataReserva.split("-");

    // Envia os dados para o backend
    try {
      await axios.post('http://localhost:3001/api/reservations', {
        nomeReserva,
        dataReserva,
        timeReserva,
        guestsReserva, mesa: selectedTable.id
      });
      alert("Reserva feita com sucesso!");
      
      // Recarrega as mesas ocupadas após a reserva
      await carregarMesasOcupadas();
    } catch (error) {
      alert('Erro ao fazer a reserva');
      console.error(error);
    }

    // Limpa campos
    setNomeReserva("");
    setDataReserva("");
    setTimeReserva("");
    setGuestsReserva(1);

    // Aqui ficaria o envio para WhatsApp se necessário
  }

  return (
    <div>
      <div className="container">
        <form className="formReserva" onSubmit={handleSubmit}>
          <h2>Faça sua reserva!</h2>

          {/* Componente de preenchimento automatico de dados */}
          <AutoCompleteUsuario
            setNome={setNomeReserva}
          />
          <label>Nome: </label>
          <input
            type="text"
            id="nomeReserva"
            value={nomeReserva}
            onChange={(e) => setNomeReserva(e.target.value)}
            placeholder="Digite seu nome"
          />

          <label>Data: </label>
          <input
            type="date"
            id="dateReserva"
            value={dataReserva}
            onChange={(e) => setDataReserva(e.target.value)}
          />

          <label>Hora: </label>
          <input
            type="time"
            id="timeReserva"
            value={timeReserva}
            onChange={(e) => setTimeReserva(e.target.value)}
          />

          <label>Número de pessoas: </label>
          <select
            id="guestsReserva"
            name="guests"
            value={guestsReserva}
            onChange={(e) => setGuestsReserva(e.target.value)}
          >
            {[...Array(8)].map((_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1} pessoa(s)</option>
            ))}
          </select>

          <div className="table-container">
            {tables.map((table, index) => (
              <div
                key={table.id}
                className={`table ${!table.available ? "occupied" : ""} ${table.selected ? "selected" : ""}`}
                data-id={table.id}
                onClick={() => selectTable(index)}
                title={!table.available ? "Mesa Ocupada" : ""}
              />
            ))}
          </div>

          <button type="submit">Reservar</button>

          <span id="dis">Disponível</span> |
          <span id="sel">Selecionada</span> |
          <span id="ocu">Ocupada</span>
        </form>
      </div>
    </div>
  );
}

export default Reserva;
