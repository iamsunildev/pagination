interface ContainerProps {
	value: string | number;
	active?: boolean;
	onClickHandler: () => void;
}

const Container: React.FC<ContainerProps> = ({value, active, onClickHandler}) => {
	return (
		<div
			onClick={onClickHandler}
			className={`w-8 h-8 flex justify-center items-center border px-3 cursor-pointer transition-all hover:bg-orange-300 ${active ? "bg-blue-200" : ""}`}>
			{value}
		</div>
	);
};

export default Container;
