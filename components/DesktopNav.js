import Link from 'next/link';
import CalendlyDynamic from './CalendlyDynamic';
import navLinks from '@/data/navLinks';

const DesktopNav = () => {
	return (
		<nav className='hidden items-center gap-5 text-base lg:flex xl:gap-6'>
			{navLinks.map((link, i) =>
				link.href === 'https://calendly.com/jonathan-funk/30-min' ? (
					// Only shown once the half-width header has room for it on one
					// line; below that the hero's own CTA sits directly underneath.
					<CalendlyDynamic
						key={i}
						className='hidden whitespace-nowrap text-seance-300 font-semibold hover:text-white transition-colors duration-500 min-[1360px]:inline-block'
					/>
				) : (
					<Link
						className='page-scroll text-seance-300 hover:text-white'
						href={link.href}
						key={i}
					>
						{link.title}
					</Link>
				)
			)}
		</nav>
	);
};

export default DesktopNav;
