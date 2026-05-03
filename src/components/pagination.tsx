import {useEffect, useState} from "react";
import PaginationButton from "./PaginationButton";

interface PaginationProps {
	totalItems: number;
	onChange: (offset: number, limit: number) => void;
}

const PAGE_WINDOW = 2;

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

const Pagination: React.FC<PaginationProps> = ({totalItems, onChange}) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [limit, setLimit] = useState(25);
	const totalPages = Math.ceil(totalItems / limit);

	useEffect(() => {
		const offset = currentPage - 1 - limit;
		onChange(offset, limit);
	}, [currentPage, limit, onChange]);

	const handlePageChange = (value: number) => {
		if (value <= 0 || value > totalPages) return;
		setCurrentPage(value);
	};

	const handleLimitChange = (newLimit: number) => {
		setLimit(newLimit);
		setCurrentPage(1);
	};

	if (!totalItems) {
		return null;
	}

	const visiblePages = [];
	for (let i = Math.max(1, currentPage - PAGE_WINDOW); i <= Math.min(totalPages, currentPage + PAGE_WINDOW); i++) {
		visiblePages.push(i);
	}

	return (
		<div className="flex gap-2">
			<PaginationButton value="<<" onClickHandler={() => handlePageChange(1)} />
			<PaginationButton
				value="<"
				disabled={currentPage === 1}
				onClickHandler={() => handlePageChange(currentPage - 1)}
			/>

			{visiblePages.map((page) => (
				<PaginationButton
					key={page}
					value={page}
					active={page === currentPage}
					onClickHandler={() => handlePageChange(page)}
				/>
			))}

			<PaginationButton
				value=">"
				disabled={currentPage === totalPages}
				onClickHandler={() => handlePageChange(currentPage + 1)}
			/>
			<PaginationButton value=">>" onClickHandler={() => handlePageChange(totalPages)} />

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

// /* Old Flow */
// /* {currentPage - 2 >= 1 && (
// 				<PaginationButton value={currentPage - 2} onClickHandler={() => handlePageChange(currentPage - 2)} />
// 			)}
// 			{currentPage - 1 >= 1 && (
// 				<PaginationButton value={currentPage - 1} onClickHandler={() => handlePageChange(currentPage - 1)} />
// 			)}

// 			<PaginationButton value={currentPage} active={true} onClickHandler={() => handlePageChange(currentPage)} />

// 			{currentPage + 1 <= totalPages && (
// 				<PaginationButton value={currentPage + 1} onClickHandler={() => handlePageChange(currentPage + 1)} />
// 			)}
// 			{currentPage + 2 <= totalPages && (
// 				<PaginationButton value={currentPage + 2} onClickHandler={() => handlePageChange(currentPage + 2)} />
// 			)} */
