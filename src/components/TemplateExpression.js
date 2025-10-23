 const TemplateExpression = () => {
  const nome = "Isadora";
  const data = {
    age: 20,
    job: "Estudante de programação",

  };
    return (
    <div>
        <h1>olá {nome}, seja bem vindo!</h1>
        <p>Você atua como: {data.job}</p>
        <p>{console.log("JSX React")}</p>
    </div>
  )
};

export default TemplateExpression;