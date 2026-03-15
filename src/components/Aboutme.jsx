import React from "react";


export default function Navbar() {
  return (
    <section className="pt-40 h-full w-full bg-primary text-secondary flex flex-col">
        
        <h1 className="px-10 font-primary text-7xl text-justify uppercase align-middle center">
          Originally from Nepal, where the Himalayas call home, but raised in the UK for most of my life. I like to immerse myself in nature and explore new places whenever I can.
        </h1>
        <div className=" mt-10 w-full flex flex-row items-start justify-between px-40 pb-20">
          <h1 className="mb-2 font-primary text-4xl">Tech stack</h1>
          <div className="text-right leading-3 uppercase opacity-90">
            <p className="font-secondary text-xl">React.js</p>
            <p className="font-secondary text-xl">Css</p>
            <p className="font-secondary text-xl">JavaScript</p>
            <p className="font-secondary text-xl">Tailwind</p>
            <p className="font-secondary text-xl">Material.UI</p>
          </div>
          <h1 className="mb-2 font-primary text-4xl">Software</h1>
          <div className="text-right leading-tight uppercase opacity-90">
            <p className="font-secondary text-xl">Visual Studio</p>
            <p className="font-secondary text-xl">Trello</p>
            <p className="font-secondary text-xl">Github</p>
          </div>
        </div>
    </section>
  )
}