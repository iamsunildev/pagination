import {useState} from "react";
import "./App.css";
import Pagination from "./components/pagination";

interface IUserData {
	id: number;
	email: string;
}

function App() {
	const [users, setUsers] = useState<IUserData[]>([]);
	const [total, setTotal] = useState(0);

	const fetchData = async (offset: number, limit: number) => {
		const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${offset}`);
		const userData = await response.json();
		setUsers(userData.users);
		setTotal(userData.total);
	};

	return (
		<div className="flex flex-col gap-10">
			<div className="w-100 h-70 overflow-y-scroll">
				{users.map((each) => (
					<div key={each.id}>
						{each.id}. {each.email}
					</div>
				))}
			</div>
			<Pagination totalItems={total} onChange={fetchData} />
		</div>
	);
}

export default App;
