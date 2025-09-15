import { useEffect } from "react";
import axios from "axios";

export function AutoCompleteUsuario({ setNome, setLocalizacao, setTelefone }){
  useEffect(() =>{
    const fetchUserData = async () => {
        const token = localStorage.getItem("token");
        if(!token) return;

        try{
            const response = await axios.get(`http://localhost:3001/api/usuarios/dados`,{
                headers: { Authorization: `Bearer ${token}`},
            });

            if (response.data){
                const user = response.data;
                setNome(user.nome || "");
                setLocalizacao(user.endereco || "");
                setTelefone(user.tel ||"");
            }
        } catch (error){
            console.error("Erro ao buscar dados do usuário logado:", error);
        }

        
    };

    fetchUserData();
    
  }, [setNome, setLocalizacao, setTelefone]);
    return null;
}