import ScrollVelocity from "./reactbits/ScrollVelocity.jsx";
import data from '../assets/projects.json';


console.log(data);

export default function Hero() {
  return (
    <section className="h-[80vh] w-full bg-primary text-secondary flex flex-col justify-center items-center overflow-hidden">
        <div className="
          h-1/2 w-[70%] mt-10 text-center 
          md:w-[55%] flex md:flex-col md:justify-end
          ">
            <h1 className="pt-4 font-primary uppercase tracking-[-5px] lg:text-8xl md:text-7xl text-5xl lg:leading-[70px] ">Born in <span className="italic font-bold">Nepal</span>. living and working in <span className="italic font-bold">London.</span></h1>
        </div>
        <div className='h-auto w-auto flex-1 flex flex-row items-center justify-center '>
            <button className="mt-4 mx-1 bg-accent text-secondary font-primary px-8 py-3 rounded-full text-lg hover:bg-secondary hover:text-accent border-2 border-secondary transition duration-300">Projects</button>
            <button className="mt-4 mx-1 bg-transparent text-secondary font-primary px-8 py-3 rounded-full text-lg hover:bg-secondary hover:text-accent border-2 border-secondary transition duration-300">LinkedIn</button>
        </div>
          <ScrollVelocity 
          texts={['abiskar Rai.', 'frontend developer.']}
          velocity={40}
          className="font-secondary uppercase w-screen italic"
        />
    </section>
  );
}