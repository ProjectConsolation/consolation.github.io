import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { codeExample, tileInformations } from "./data";

export default function ProjectInformation(){
  return (
    <div className="z-10 pointer-events-none
     absolute w-screen h-screen flex items-center justify-center"
      style={{
        opacity: `calc((var(--scroll-offset, 0) - 0.5) * 2)`,
        visibility: `var(--display-info, hidden)` as any,
      }
      }>
      <div className="border-l border-r border-red-600/30 w-4/5 h-screen
      bg-red-600/10 flex flex-col overflow-y-auto pointer-events-auto">
        <h1 className="text-white font-qos text-4xl m-4">
          PROJECT CONSOLATION
        </h1> 
        <iframe
          className="rounded-xl mx-36 h-full aspect-video"
          src="https://www.youtube.com/embed/0Zu-5G9qdcg?modestbranding=1&rel=0&color=white"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        <div className="flex flex-wrap justify-center items-center my-4">
          {tileInformations.map((tileInformation, index) => (
            <div key={index}
            className="pointer-events-auto transition-all duration-500 ease-in-out overflow-hidden
            border w-72 bg-red-600/10 rounded-xl flex flex-col m-2 hover:scale-105 text-white border-black">
              <img className="w-full object-cover" src={tileInformation.img} alt={tileInformation.alt}/>
              <div className="p-1">
                <h1 className="font-qos text-2xl">
                  {tileInformation.title}
                </h1>
                <p>{tileInformation.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-8 border my-4 mx-24 bg-gray-700 rounded-lg">
          <SyntaxHighlighter 
            className="rounded-lg"
            language="cpp" // Best match for GSC
            style={vscDarkPlus}
            showLineNumbers={true}
          >
            {codeExample}
          </SyntaxHighlighter>
        </div>
        <p className="text-white text-center mb-2">
          Project Consolation is not affiliated with Activision or Treyarch. All rights belong to their respective owners.
        </p>
      </div>
    </div>
  )
}
