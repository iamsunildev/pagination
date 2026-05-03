interface PaginationButtonProps {
	value: string | number;
	active?: boolean;
	onClickHandler: () => void;
	disabled?: boolean;
}

const PaginationButton: React.FC<PaginationButtonProps> = ({value, active, onClickHandler, disabled}) => {
	return (
		<button
			disabled={disabled}
			onClick={onClickHandler}
			className={`w-8 h-8 flex justify-center items-center border px-3 transition-all hover:bg-orange-300 ${active ? "bg-blue-200" : ""} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}>
			{value}
		</button>
	);
};

export default PaginationButton;
