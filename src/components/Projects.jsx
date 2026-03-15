import FlowingMenu from './reactbits/FlowingMenu.jsx';


export default function Projects() {
    return (
        <section className="pt-40 h-full w-full bg-primary text-secondary">
            <div className='flex flex-col items-center justify-center'>
                <h2 className='font-primary text-2xl uppercase'>My works</h2>
                <h1 className='font-secondary text-6xl uppercase'>My Projects</h1>
            </div>
            <FlowingMenu/>
        </section>
    )
}