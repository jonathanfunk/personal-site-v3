import CalendlyDynamic from './CalendlyDynamic';

const Hero = () => {
	return (
		<section className='bg-seance-950 px-7 py-20 lg:px-20 lg:py-36 flex justify-center'>
			<div className='container max-w-xl text-center m-auto lg:m-0'>
				<h2 className='text-3xl mb-6 text-white font-bold'>
					Ready to Discuss Your Project?
				</h2>
				<p className='text-seance-200 mb-8 leading-relaxed'>
					Tell me what your website needs to do, and I&rsquo;ll tell you how I&rsquo;d get it there. Schedule a call or email me at{' '}
					<a
						href='mailto:web@jonathanfunk.ca'
						className=' text-seance-300 hover:text-white'
					>
						web@jonathanfunk.ca
					</a>
					.
				</p>
				<div className='flex flex-col md:flex-row md:justify-center'>
					<CalendlyDynamic className='btn text-seance-700 bg-white hover:bg-seance-900 hover:text-white hover:border-seance-900 mb-3 md:mr-6 md:mb-0' />
				</div>
			</div>
		</section>
	);
};

export default Hero;
