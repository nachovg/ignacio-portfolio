import { jobExperience } from "@/data/experience";

const opacityAndColor = "transition-all duration-300 opacity-0 group-hover/item:opacity-100";

export function Experience() {
  return (
    <section id="experience" className="px-16 my-30">
        <div className="flex justify-center w-full grid lg:grid-cols-2 sm:grid-cols-1  group">

          <h1 className="absolute flex -my-40 left-1/2 -translate-x-1/2 text-[9vw] font-bold text-slate-50 text-shadow-lg transition-colors duration-900 group-hover:text-emerald-600">Experience</h1>

        {
          jobExperience.map((item) => (
             <div key={item.title} className={`flex group/item relative h-[60vh] w-full h-full justify-center overflow-hidden bg-slate-50 p-10 transition-all duration-300 
             before:absolute before:inset-x-0 before:bottom-0 before:h-0 before:bg-emerald-600 before:transition-all before:duration-500 before:ease-out hover:before:h-full hover:text-slate-50`}>

              <h2  className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-3xl font-bold transition-all duration-500 group-hover/item:top-8 hover:-translate-y-0">{item.company}</h2>

              <ul className="z-10 list-disc text-slate-50 space-y-4">
                <li><h1 className={`${opacityAndColor} justify-center text-2xl font-bold pt-10`}>{item.period}</h1></li>
                <li><span className={`${opacityAndColor} font-bold`}>{item.title}</span></li>
                <li><p className={`${opacityAndColor} text-justify w-full`}>{item.description}</p></li>
               <li>
                <div className="w-full flex justify-between grid grid-cols-4">{
                  
                  item.technologies.map((tech) =>{

                      const Icon = tech.icon;

                      return(
                        <div key={tech.name} className="group/tech flex p-2 items-end">
                          <Icon className={`h-8 w-8 ${opacityAndColor} group-hover/tech:animate-spin-once`} aria-hidden="true" />
                          <span className="px-2 transition-text group-hover/tech:font-bold">{tech.name}</span>
                        </div>
                      )
                  })
                }
                </div>
               </li>
              </ul>
            </div>
          )
          )
      
        }
        </div>
    </section>
  )
}