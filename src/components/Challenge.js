function Challenge() {
  const valor1 = 10;
  const valor2 = 20;

  const somarValores = () => {
    console.log("Resultado da soma:", valor1 + valor2);
  };

  return (
    <div>
      <h2>Desafio 2 - Componente Challenge </h2>
      <p>Valor 1: {valor1}</p>
      <p>Valor 2: {valor2}</p>
      <button onClick={somarValores}>Somar Valores</button>
    </div>
  );
}

export default Challenge;