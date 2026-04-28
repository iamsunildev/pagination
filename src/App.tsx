import {useState} from "react";
import "./App.css";
import Pagination from "./components/pagination";
import DATA from "./data/data.json";

function App() {
	const [data, setData] = useState(DATA);

	const handlePaginate = (startPage: number, endPage: number) => {
		const slicedData = DATA.slice(startPage, endPage);
		setData(slicedData);
	};

	return (
		<div className="flex flex-col gap-10">
			<div className="w-100 h-70 overflow-y-scroll">
				{data.map((each) => (
					<div key={each.id}>
						{each.id}. {each.email}
					</div>
				))}
			</div>
			<Pagination total_data={DATA.length} onChange={handlePaginate} />
		</div>
	);
}

export default App;
