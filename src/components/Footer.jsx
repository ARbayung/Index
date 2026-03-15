export default function Footer(){
    return(
        <footer className="w-full h-full pt-20">
            <div className="flex flex-row w-full p-20">
                <div className="w-1/2 flex flex-col">
                    <h1 className="font-bold text-5xl font-primary uppercase text-left">a.bayung28@gmail.com</h1>
                    <div className="flex flex-row w-full pt-10">
                        <div className="font-primary text-lg w-1/2">
                            <p className="font-primary ">London</p>
                            <p className="font-primary">New Malden</p>
                        </div>
                        <div className="text-lg font-primary w-1/2">
                            <p className="text-right ">Office hours</p>
                            <p className="text-right">Tuesday 9am - 5pm</p>
                        </div>
                    </div>
                    
                </div>
                <div className="text-lg w-1/2">
                    <h1 className="font-bold text-5xl font-primary uppercase text-right">(+44)7845011585</h1>
                    <p className="font-primary bold text-right pt-10">Open to work!</p>
                </div>
            </div>
        </footer>
    )
}