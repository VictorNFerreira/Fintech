import Header from "./Components/Header";
import Sidenav from "./Components/Sidenav";
import {DataProvider} from "./DataContext";
import Resumo from "./Pages/Resumo";
import "./style/style.css";

function App()
{
  return <DataProvider>
    <div className="container">
        <Sidenav/>

        <main>
            <Header/>
            <Resumo/>
        </main>
    </div>
  </DataProvider>

}

export default App;
