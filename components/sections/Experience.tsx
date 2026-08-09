import { jobExperience } from "@/data/experience";

const opacityAndColor = "transition-all duration-300 opacity-100 group-hover/item:opacity-100";

export function Experience() {
  return (
    <section id="experience" className="px-2 my-30">
        <div className="flex justify-center w-full grid lg:grid-cols-2 sm:grid-cols-1 group">
          <h1 className="absolute sm:-my-20 md:-my-20 lg:-my-40 left-1/2 -translate-x-1/2 text-[9vw] font-bold text-emerald-600 text-shadow-lg transition-colors duration-900 group-hover:text-emerald-600 lg:text-slate-50">Experience</h1>
        {
          jobExperience.map((item) => (
             <div key={item.title} className={`flex mt-20 group/item relative h-[60vh] h-full justify-center overflow-hidden bg-emerald-600 p-10 transition-all duration-300 
             before:absolute before:inset-x-0 before:bottom-0 before:h-0 before:bg-emerald-600 before:transition-all before:duration-500 before:ease-out hover:before:h-full hover:text-slate-50 sm:h-full sm:bg-emerald-600 lg:bg-slate-50 sm:pt-10 sm:mt-10 border-b-10 border-slate-50`}>
             
              <h2  className="absolute left-1/2 text-slate-50 lg:top-1/2 z-10 -translate-x-1/2 text-3xl font-bold transition-all duration-500 group-hover/item:text-slate-50 group-hover/item:top-8 sm:top-8 sm:text-slate-50 lg:text-black">{item.company}</h2>

              <ul className="z-10 list-disc text-slate-50 space-y-3">
                <li><h1 className={`${opacityAndColor} justify-center text-2xl font-bold pt-10 lg:opacity-0`}>{item.period}</h1></li>
                <li><span className={`${opacityAndColor} font-bold lg:opacity-0`}>{item.title}</span></li>
                <li><p className={`${opacityAndColor} text-justify w-full lg:opacity-0`}>{item.description}</p></li>
                <li>
                <div className="w-full flex justify-between grid grid-cols-4">{
                  item.technologies.map((tech) =>{
                      const Icon = tech.icon;
                      return(
                        <div key={tech.name} className="group/tech flex p-2 items-end">
                          <Icon className={`h-8 w-8 ${opacityAndColor} group-hover/tech:animate-spin-once sm:opacity-100 lg:opacity-0`} aria-hidden="true" />
                          <span className={`${opacityAndColor} px-2 transition-text group-hover/tech:font-bold lg:opacity-0`}><p>{tech.name}</p></span>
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