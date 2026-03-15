export default function Navbar() {
    return (
    <nav className="h-0 py-6 w-full px-8 bg-primary text-white sticky top-0 z-50 mix-blend-difference">
        <div className="flex flex-row items-center justify-between">
            <a><h1 className="font-secondary text-xl uppercase text-accent font-bold mix-blend-difference">Abiskar Rai</h1></a>
            <a><h1 className="font-primary text-xl uppercase text-secondary underline">Download</h1></a>
        </div>
    </nav>
  );
}