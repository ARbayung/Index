import { useLocation, useParams } from "react-router-dom";
import {useEffect} from "react";
import data from '../../assets/projects.json';
export default function ProjectPage(){

    const {pathname} = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    const{id} = useParams();

    const project = data[id];

    console.log(project);

    return(
        <section className="h-full w-full ">
            <div className="h-full w-full flex flex-col items-center justify-center gap-5">
                <header className="w-full h-auto">
                    <img src={project.image} className="z-0 w-full h-[25em] object-cover" alt="Project Image"/>
                </header>
                
                <section className="px-40 py py-20 flex flex-col gap-5">
                    <div>
                        <h2 className="font-primary text-3xl uppercase italic font-bold">{project.subtitle}</h2>
                        <h1 className="font-secondary text-6xl uppercase">{project.title}</h1>
                    </div>

                    <p className=" font-primary text-2xl">{project.overview}</p>

                    <div className="grid grid-cols-2 gap-2 pb-5">
                        <div>
                            <h1 className="font-secondary text-4xl uppercase">Role</h1>
                            <h3 className="font-primary text-2xl pt-1">{project.role}</h3>
                        </div>
                        <div>
                            <h1 className="font-secondary text-4xl uppercase">Tools</h1>
                            <p className="font-primary text-2xl pt-1">{project.tools}</p>
                        </div>
                        <div>
                            <h1 className="font-secondary text-4xl uppercase">client</h1>
                            <p className="font-primary text-2xl pt-1">{project.client}</p>
                        </div>
                        
                    </div>

                    <div>
                        <h1 className="font-secondary text-4xl uppercase">Challenge</h1>    
                        <p  className="pt-1 font-primary text-2xl">{project.challange}</p>
                    </div>
                    
                    
                    <div>
                        <h1 className="font-secondary text-4xl uppercase">Process</h1>
                        <ul className="pt-1">
                            {project.process.map((para, index) => (
                            <li key={index} className="font-primary text-2xl">{para}</li>
                        ))}
                        </ul>
                    </div>
                    
                    <div>
                        <h1 className="font-secondary text-4xl uppercase">Outcome</h1>
                        <p className="pt-1 font-primary text-2xl">{project.outcome}</p>
                    </div>
                    
                </section>
                
            </div>
        </section>
    )
}