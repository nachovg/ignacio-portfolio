import { techStack } from "@/data/techStack";

export function TechStack() {
  return (
    <section id="tech-stack" className="w-full bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tight text-emerald-600">
          Stack
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {techStack.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm z-1"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {category.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">

                {category.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.name}
                      className="group relative overflow-hidden rounded-full border border-slate-200 bg-white p-3 shadow-sm transition-colors duration-300 before:absolute before:inset-x-0 before:bottom-0 before:h-0 before:bg-emerald-600 before:transition-all before:duration-300 before:ease-out hover:before:h-full"
                    >  
                      <div className="relative z-10 flex items-center gap-3">

                        <Icon className="h-4 w-4 text-slate-700 transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                        <span className="text-sm font-semibold text-slate-900 transition-colors duration-300 group-hover:text-white">{item.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}