import './App.css';
//import do componente
import FirstComponent from './components/FirstComponent';
import TemplateExpression from './components/TemplateExpression';
import MyComponent from './components/MyComponent';
import Event from './components/Event';
import Challenge from './components/Challenge';
function App() {
  return (
    <div className="App">
      <p>Fundamentos do React</p>
     
      <FirstComponent/>
      <TemplateExpression/>
      <MyComponent/>
      <Event/>
          <div>
        <h2>Desafio 1</h2>
     <p className="meuTexto">React é lindo!</p>
      </div>
    
      <Challenge/>
        <br></br>
 
      
    </div>
  );
}

export default App;
