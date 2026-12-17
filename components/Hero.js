import Link from 'next/link';
import CalendlyDynamic from './CalendlyDynamic';

// On desktop the hero is pinned to the left half of the viewport. The inner
// column scrolls on its own if the content is ever taller than the screen
// (short laptop windows, enlarged text) so the CTAs can never be cut off.
const Hero = () => {
	return (
		<section className='bg-gradient-to-br from-seance-950 to-seance-800 lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-1/2 lg:flex-col lg:pt-28'>
			<div className='flex min-h-96 px-7 pb-20 pt-32 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-12 lg:pb-12 lg:pt-0 xl:px-20'>
				<div className='my-auto max-w-xl text-white'>
					<p className='mb-6 font-semibold text-seance-200 short:mb-4'>
						Hi! My name is Jonathan Funk.
					</p>
					<h1 className='mb-6 text-3xl font-bold lg:text-[clamp(2rem,min(1rem+2.5vw,7.5svh),3rem)] lg:leading-[1.1] short:mb-4'>
						I am a{' '}
						<span className='text-seance-300 italic'>website designer & developer</span>{' '}
						based in Vancouver, BC
					</h1>
					<p className='mb-8 max-w-md text-seance-200 short:mb-6'>
						I create minimal websites built around clarity, usability, and performance, and made to pay for themselves.
					</p>
					<div className='flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-x-6'>
						<CalendlyDynamic className='btn text-seance-700 bg-white hover:bg-seance-900 hover:text-white hover:border-seance-900' />
						<Link
							href='#projects'
							scroll={true}
							className='btn text-white border-white hover:bg-white hover:text-seance-700'
						>
							See Projects
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
