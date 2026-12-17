// import Image from 'next/image';
import Hero from '@/components/Hero';
import counters from '@/data/counters';
import projects from '@/data/projects';
import Counter from '@/components/Counter';
import ProjectCard from '@/components/ProjectCard';
import CTA from '@/components/CTA';
import CalendlyDynamic from '@/components/CalendlyDynamic';
import TestimonialSlider from '@/components/TestimonialSlider';
import Banner from '@/components/Banner';

export const metadata = {
	title: 'Jonathan Funk | Web Designer & Developer',
	description:
		'I create minimalistic websites that prioritize ease of use and performance. Send an email to web@jonathanfunk.ca to get started!',
	openGraph: {
		title: 'Jonathan Funk | Web Designer & Developer',
		description:
			'I create minimalistic websites that prioritize ease of use and performance. Send an email to web@jonathanfunk.ca to get started!',
		url: 'https://www.jonathanfunk.ca',
		siteName: 'Jonathan Funk | Web Designer & Developer',
		images: [
			{
				url: 'https://www.jonathanfunk.ca/images/mobile-mocks.webp',
				width: 600,
				height: 300,
			},
		],
		locale: 'en_CA',
		type: 'website',
	},
};

export default function Home() {
	return (
		<div>
			<Hero />
			<main className='lg:w-1/2 lg:ml-[50%]'>
				<section className='lg:min-h-screen bg-seance-50' id='home'>
          <Banner />
					{/* <Image
						className='hidden md:block w-full lg:min-h-screen object-cover'
						src='/images/desktop-mocks.webp'
						alt='Desktop Mockups'
						width={1600}
						height={1600}
						priority
					/>
					<Image
						className='md:hidden w-full'
						src='/images/mobile-mocks.webp'
						alt='Mobile Mockups'
						width={600}
						height={300}
						priority
					/> */}
				</section>
				<section className='px-7 py-20 lg:px-12 lg:py-36 xl:px-20' id='about'>
					<div className='max-w-xl'>
						<h2 className='text-3xl mb-4 text-seance-950 font-bold'>
							About Me
						</h2>
						<p className='text-xl text-seance-950 mb-6 leading-relaxed'>
							I am dedicated to fostering relations and achieving your goals through practical, data driven solutions.
						</p>
						<p className='mb-8'>
							Your website is a working asset for your business, not an art project. While anyone can build a website, few know how to build one that establishes credibility and gets real results. Every decision I make comes back to one question: does this actually help you? If your website isn&rsquo;t pulling its weight, let&rsquo;s talk.
						</p>
						<div>
							<CalendlyDynamic className='btn text-white border-seance-900 bg-seance-900 shadow-md hover:bg-seance-950 hover:border-seance-950' />
						</div>
					</div>
				</section>
				<section className='bg-seance-950 px-7 py-11 lg:px-12 lg:py-20 xl:px-20'>
					<div className='container md:grid md:grid-cols-3 text-center text-white m-auto lg:m-0'>
						{counters.map((counter, i) => (
							<Counter key={i} {...counter} />
						))}
					</div>
				</section>
				<section className='px-7 py-20 lg:px-12 lg:py-36 xl:px-20' id='projects'>
					<div className='container m-auto lg:m-0'>
						<div className='max-w-xl'>
							<h2 className='text-3xl mb-4 text-seance-950 font-bold'>
								Featured Projects
							</h2>
							<p className='mb-8'>
								I&rsquo;ve worked with diverse businesses, from solopreneurs to medium-sized companies, both directly and through agency partners. Every site here was made with a clear goal in mind.
							</p>
						</div>
						{/* Content-driven columns: a second column only appears once each card
						    can be 18rem+ wide, so the overlay text never buries the photo. */}
						<div className='grid gap-6 mb-8 grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))]'>
							{projects.map((project, i) => (
								<ProjectCard {...project} key={i} />
							))}
						</div>
						<div className='flex justify-center'>
							<CalendlyDynamic className='btn text-white border-seance-900 bg-seance-900 shadow-md hover:bg-seance-950 hover:border-seance-950' />
						</div>
					</div>
				</section>
				<section
					className='px-7 py-20 lg:px-12 lg:py-36 xl:px-20 bg-slate-50'
					id='testimonial'
				>
          <TestimonialSlider />
				</section>
				<CTA />
			</main>
		</div>
	);
}
