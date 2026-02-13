import { useState } from "react";

import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Estudar conceitos básicos de JavaScript",
      category: "Estudos",
      isCompleted: false,
    },
    {
      id: 2,
      text: "Finalizar relatório mensal",
      category: "Trabalho",
      isCompleted: false,
    },
    {
      id: 3,
      text: "Agendar consulta médica",
      category: "Pessoal",
      isCompleted: false,
    },
    {
      id: 4,
      text: "Organizar planilha de gastos",
      category: "Finanças",
      isCompleted: false,
    },
    {
      id: 5,
      text: "Treinar por 30 minutos",
      category: "Saúde",
      isCompleted: false,
    },
    {
      id: 6,
      text: "Ler 20 páginas de um livro",
      category: "Leitura",
      isCompleted: false,
    },
    {
      id: 7,
      text: "Responder e-mails pendentes",
      category: "Trabalho",
      isCompleted: false,
    },
    {
      id: 8,
      text: "Estudar para certificação",
      category: "Carreira",
      isCompleted: false,
    },
    {
      id: 9,
      text: "Limpar e organizar o quarto",
      category: "Casa",
      isCompleted: false,
    },
    {
      id: 10,
      text: "Planejar metas da semana",
      category: "Planejamento",
      isCompleted: false,
    },
  ]);

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>
      <div className="todo-list">
        {todos.map((todo) => (
          <div className="todo">
            <div className="content">
              <p>{todo.text}</p>
              <div className="category">({todo.category})</div>
            </div>
            <div>
              <button>Completar</button>
              <button>X</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
