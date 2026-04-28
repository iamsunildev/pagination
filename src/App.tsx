import "./App.css";
import Pagination from "./components/pagination";
import DATA from "./data/data.json";

function App() {
	return (
		<div>
			<Pagination total_data={DATA.length} limit={10} />
		</div>
	);
}

export default App;
