const GridBackground = ({ children }) => {
	return (
		<div className='relative isolate w-full bg-black text-white bg-grid-white/[0.2]'>
			<div className='pointer-events-none absolute inset-0 z-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]'></div>
			<div className='relative z-10'>{children}</div>
		</div>
	);
};
export default GridBackground;
