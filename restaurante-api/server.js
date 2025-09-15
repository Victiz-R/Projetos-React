// Importa o framework Express para criar o servidor
import express from "express";
// Importa o CORS para permitir requisições de outros domínios (como o frontend)
import cors from "cors";
// Importa dotenv para ler variáveis de ambiente do arquivo .env
import dotenv from "dotenv";
// Importa o controlador de autenticação (login)
import authController from './controllers/authController.js';
// Importa as rotas de pedidos
import pedidosRoutes from "./routes/pedidosRoutes.js";
// Importa as rotas de registro (e possivelmente outras)
import registerRoute from "./register.js";
// Importa as rotas de orders
import ordersRoutes from "./orders.js";
// Importa as rotas de Pedidos
import routerReservations from "./reservations.js";

// Carrega as variáveis de ambiente
dotenv.config();

// Cria a aplicação Express
const app = express();

// Aplica o middleware CORS (permite requisições do frontend)
app.use(cors());
// Aplica o middleware para interpretar JSON no corpo das requisições
app.use(express.json());

// Rota de login: chama o controlador de login ao receber POST em /api/login
app.post("/api/login", authController.login);
// Rotas de pedidos - agora usando o router corretamente
app.use("/api", pedidosRoutes);
// Rotas de registro e outras
app.use("/api", registerRoute);
// Rotas de orders
app.use("/api", ordersRoutes);
// Rotas de Reservas
app.use("/api", routerReservations);

// Inicia o servidor na porta 3001
app.listen(3001, () => console.log("API rodando em http://localhost:3001"));
