"use client";
import { useState, useEffect, useRef  } from "react";


const color = "#059669";

export function About(){
      const [positionX, setPositionX] = useState(0);
      const [percentage, setPercentage] = useState(0);
      const [textOpacity, setTextOpacity] = useState(100);

      const ref = useRef<HTMLDivElement>(null);

      const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPercentage((e.clientX - positionX) / rect.width * 100);
        setTextOpacity(percentage);
        };

        const handleClick = () => {
            setTextOpacity(100);
        }

       useEffect(() => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            setPositionX(rect.left);
        }, []);

    return(
        <section id="about" className="flex min-h-screen">
            <div className="bg-emerald-600 flex-direction:column w-full items-center justify-center py-20 px-10">
                 <div className="flex w-full items-center justify-center">
                   <h1 className={`text-9xl font-bold bg-clip-text text-transparent`} 
                        style={{
                            backgroundImage: `linear-gradient(to right,
                                #059669 ${percentage}%,
                                #FFFFFF ${percentage}%)`
                        }} 
                        onMouseMove={handleMouseMove} onClick={handleClick} ref={ref}>About .</h1>
            </div>
                
                <p className="text-2xl text-justify w-full text-emerald-900 pt-20" style={{color: `rgb(250 250 250/ ${textOpacity}%)`}} > I am a <b>Front-End / Full-Stack Engineer</b> with 6+ years of experience building enterprise web and mobile applications, mainly in digital <b>banking and financial services</b> environments.
                My strongest focus is <b>frontend and mobile development</b>, especially with<b> React, React Native, JavaScript, TypeScript, HTML, CSS, and responsive UI implementation.</b> Over the years, I have worked on products used across <b>iOS, Android, and web platforms,</b> building interfaces that need to be reliable, performant, and easy to use across different devices.
                I have also worked beyond the UI layer, integrating applications with REST APIs, backend services, databases, CI/CD pipelines, and cloud infrastructure. My experience includes <b>Node.js, Java, SQL, AWS services such as Lambda, S3, RDS, Cognito, and API Gateway,</b> as well as deployment and automation tools like <b>GitHub Actions, AWS CodePipeline, Jenkins, and Git.</b>
                I enjoy working at the intersection of clean interface development, scalable frontend architecture, performance optimization, and practical product delivery. I have experience collaborating with cross-functional teams, participating in code reviews, improving APIs and database queries, documenting work, testing features, and supporting production-ready applications in agile environments.
                Today, I am focused on growing as a Senior Frontend Engineer with strong full-stack awareness — someone who can build polished user experiences, understand the systems behind them, and contribute to products that are both technically solid and useful for real users.</p>
            </div>
        </section>
    )
}