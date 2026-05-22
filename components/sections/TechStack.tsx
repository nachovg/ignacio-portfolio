import { techStack } from "@/data/techStack";
export function TechStack() {
  return (
    <section id="tech-stack" className="py-16">
      <h2>Technical Stack</h2>
    
    {techStack.map((category)=>(
        <div key={category.title} className="text-slate-900">
          <h3>{category.title}</h3>

          <ul>
            {category.items.map((item)=>(
              <li key={item}>{item}</li>
            ))
            }
          </ul>
        </div>
    ))
    }
    </section>
  );
}