import {BrowserRouter, Route, Routes} from "react-router-dom";
import Header from "./Components/Header";
import Sidenav from "./Components/Sidenav";
import {DataProvider} from "./DataContext";
import Resumo from "./Pages/Resumo";
import Vendas from "./Pages/Vendas";
import Venda from "./Pages/Venda";
import "./style/style.css";

function App()
{
	return <BrowserRouter basename="/Fintech">
		<DataProvider>
			<div className="container">
				<Sidenav/>

				<main>
					<Header/>

					<Routes>
						<Route path="/" element={<Resumo/>}/>
						<Route path="/vendas" element={<Vendas/>}/>
						<Route path="/vendas/:id" element={<Venda/>}/>
					</Routes>
				</main>
			</div>
		</DataProvider>
	</BrowserRouter>

}

export default App;
