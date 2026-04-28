import {useState} from "react";
import Container from "./container";

interface PaginationProps {
	total_data: number;
	limit: number;
}

const Pagination: React.FC<PaginationProps> = ({total_data, limit}) => {
	const [currentPage, setCurrentPage] = useState(20);
	const totalPages = total_data / limit;

	// if(totalPages < 5) {}

	return (
		<div className="flex gap-2">
			<Container value="<<" />
			<Container value="<" />
			{currentPage - 2 > 0 && <Container value={currentPage - 2} />}
			{currentPage - 1 > 0 && <Container value={currentPage - 1} />}
			<Container value={currentPage} active={true} />
			{currentPage + 1 <= totalPages && <Container value={currentPage + 1} />}
			{currentPage + 2 <= totalPages && <Container value={currentPage + 2} />}
			<Container value=">" />
			<Container value=">>" />
		</div>
	);
};

export default Pagination;
