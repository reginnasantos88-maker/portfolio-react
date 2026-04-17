function Projetos() {
  const projetos = [
    { nome: "Projeto 1", descricao: "Meu primeiro projeto" },
    { nome: "Projeto 2", descricao: "Outro projeto legal" }
  ];

  return (
    <div>
      <h2>Meus Projetos</h2>
      {projetos.map((projeto, index) => (
        <div key={index}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
        </div>
      ))}
    </div>
  );
}

export default Projetos;