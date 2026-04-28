interface ContainerProps {
	value: string | number;
	active?: boolean;
}

const Container: React.FC<ContainerProps> = ({value, active}) => {
	return (
		<div className={`border px-3 cursor-pointer transition-all hover:bg-orange-300 ${active ? "bg-blue-200" : ""}`}>
			{value}
		</div>
	);
};

export default Container;
