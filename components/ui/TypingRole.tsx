"use client";

import { useEffect, useState } from "react";

const words = ["Frontend", "&", "Mobile", "Engineer"];

export default function TypingRole(){
    const [displayText, setDisplayText] = useState("");
    const [wordIndex, setWordIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() =>{
    if(wordIndex >= words.length) return;

    const currentWord = words[wordIndex];

    const timeout = setTimeout(()=> {
        setDisplayText((prev) => prev + currentWord[charIndex]);

        if(charIndex + 1 < currentWord.length){
            setCharIndex((prev) => prev + 1);
        }else{
            setDisplayText((prev) => wordIndex !== words.length-1 ? prev + " " : prev);
            setCharIndex(0);
            setWordIndex((prev) => prev + 1);
        }
    }, 100);
    return () => clearTimeout(timeout);
}, [wordIndex, charIndex]);


return(
    <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
        {displayText}
        {wordIndex < words.length ? "_" : <span className="animate-ping">_</span>}
    </p>
);
}

