'use client';
import { useRef, useState, useEffect } from 'react';
import { getImageProps } from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

function useParallax(value, distance) {
	return useTransform(value, [1, 0], [-distance, distance]);
}

// Art-directed mockup column: the browser downloads only the source that
// matches the viewport, instead of fetching (and CSS-hiding) both sizes.
// Decorative collage, so alt is empty; the projects are listed in full below.
const MockColumn = ({ mobile, desktop }) => {
	const {
		props: { srcSet: desktopSrcSet },
	} = getImageProps({ src: desktop, width: 375, height: 1446, alt: '' });
	const { props: mobileProps } = getImageProps({
		src: mobile,
		width: 300,
		height: 1152,
		alt: '',
		priority: true,
	});
	return (
		<picture>
			<source
				media='(min-width: 768px)'
				srcSet={desktopSrcSet}
				width={375}
				height={1446}
			/>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img {...mobileProps} alt='' className='drop-shadow-md h-auto md:w-[375px]' />
		</picture>
	);
};

const columns = [
	{ mobile: '/images/mobile-mocks-1.webp', desktop: '/images/desktop-mocks-column-1.webp', direction: 'down' },
	{ mobile: '/images/mobile-mocks-2.webp', desktop: '/images/desktop-mocks-column-2.webp', direction: 'up' },
	{ mobile: '/images/mobile-mocks-3.webp', desktop: '/images/desktop-mocks-column-3.webp', direction: 'down' },
];

const Banner = () => {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		// Matches Tailwind's `md` boundary exactly (md starts at 768px).
		const mediaQuery = window.matchMedia('(max-width: 767px)');

		// Update state based on media query result
		const handleMediaQueryChange = () => setIsMobile(mediaQuery.matches);
		handleMediaQueryChange();

		// Attach event listener for media query change
		mediaQuery.addEventListener('change', handleMediaQueryChange);
		return () =>
			mediaQuery.removeEventListener('change', handleMediaQueryChange);
	}, []);

	const ref = useRef(null);
	const { scrollYProgress } = useScroll({ target: ref });
	const parallaxScrollDown = useParallax(
		scrollYProgress,
		isMobile ? -75 : -200
	);
	const parallaxScrollUp = useParallax(scrollYProgress, isMobile ? 75 : 200);

	return (
		<div className='h-64 flex md:h-96 lg:h-screen overflow-hidden justify-center items-center'>
			<div className='flex gap-3 md:gap-5 rotate-[30deg]'>
				{columns.map(({ mobile, desktop, direction }) => (
					<div className='md:w-[375px] md:h-[1600px]' key={mobile}>
						<motion.div
							style={{
								y: direction === 'down' ? parallaxScrollDown : parallaxScrollUp,
							}}
						>
							<MockColumn mobile={mobile} desktop={desktop} />
						</motion.div>
					</div>
				))}
				{isMobile && (
					<div>
						<motion.div style={{ y: parallaxScrollUp }}>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								{...getImageProps({
									src: '/images/mobile-mocks-4.webp',
									width: 300,
									height: 1152,
									alt: '',
								}).props}
								alt=''
								className='drop-shadow-md'
							/>
						</motion.div>
					</div>
				)}
			</div>
		</div>
	);
};

export default Banner;
