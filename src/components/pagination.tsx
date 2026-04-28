import {useEffect, useState} from "react";
import Container from "./container";

interface PaginationProps {
	total_data: number;
	onChange: (startPage: number, endPage: number) => void;
}

const LIMIT_OPTIONS = [
	{
		label: 10,
		value: 10,
	},
	{
		label: 25,
		value: 25,
	},
	{
		label: 50,
		value: 50,
	},
	{
		label: 100,
		value: 100,
	},
];

const Pagination: React.FC<PaginationProps> = ({total_data, onChange}) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [limit, setLimit] = useState(25);
	const totalPages = total_data / limit;

	useEffect(() => {
		onChange(currentPage * limit - limit, currentPage * limit);
	}, []);

	const switchPageHandler = (value: number) => {
		if (value <= 0 || value > totalPages) return;
		setCurrentPage(value);
		onChange(value * limit - limit, value * limit);
	};

	const handleLimitChange = (newLimit: number) => {
		setLimit(newLimit);
		setCurrentPage(1);
		onChange(1 * newLimit - newLimit, 1 * newLimit);
	};

	return (
		<div className="flex gap-2">
			<Container value="<<" onClickHandler={() => switchPageHandler(1)} />
			<Container value="<" onClickHandler={() => switchPageHandler(currentPage - 1)} />

			{currentPage - 2 >= 1 && (
				<Container value={currentPage - 2} onClickHandler={() => switchPageHandler(currentPage - 2)} />
			)}
			{currentPage - 1 >= 1 && (
				<Container value={currentPage - 1} onClickHandler={() => switchPageHandler(currentPage - 1)} />
			)}

			<Container value={currentPage} active={true} onClickHandler={() => switchPageHandler(currentPage)} />

			{currentPage + 1 <= totalPages && (
				<Container value={currentPage + 1} onClickHandler={() => switchPageHandler(currentPage + 1)} />
			)}
			{currentPage + 2 <= totalPages && (
				<Container value={currentPage + 2} onClickHandler={() => switchPageHandler(currentPage + 2)} />
			)}

			<Container value=">" onClickHandler={() => switchPageHandler(currentPage + 1)} />
			<Container value=">>" onClickHandler={() => switchPageHandler(totalPages)} />

			<div className="flex justify-center items-center pl-3 border">
				<select value={limit} onChange={(e) => handleLimitChange(Number.parseInt(e.target.value))}>
					{LIMIT_OPTIONS.map((el) => (
						<option key={el.value} value={el.value}>
							{el.label}
						</option>
					))}
				</select>
			</div>
		</div>
	);
};

export default Pagination;
