import Header from "./Components/Header";
import Sidenav from "./Components/Sidenav";
import Resumo from "./Pages/Resumo";
import "./style/style.css";

function App()
{
  return <div>
    <Sidenav/>

    <main>
        <Header/>
        <Resumo/>
    </main>
  </div>

}

export default App;
