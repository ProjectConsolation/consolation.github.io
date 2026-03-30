interface SocialLink {
  url: string;
  tag:string;
  img:string;
  width:number;
  height:number;
};

type SocialLinks = SocialLink[];

const socialLinks: SocialLinks = [
  {url:"https://x.com/007Consolation",
    tag:"X", 
    img:"/x_logo.svg", 
    width:60, 
    height:60
  },
  {url:"https://github.com/ProjectConsolation", 
    tag:"GitHub", 
    img:"/github.svg", 
    width:60, 
    height:60
  },
  {url:"https://www.youtube.com/@ProjectConsolation", 
    tag:"YouTube", 
    img:"/youtube.svg", 
    width:80, 
    height:60
  }
];

interface TileInformation {
  title:string;
  description:string;
  img:string;
  alt:string
}

type TileInformations = TileInformation[];
//would be features we have added, e.g ingame console, borderless support, raw mouse input, gsc, etc

//https://github.com/ProjectConsolation/Client/wiki
const tileInformations:TileInformations = [
  {
    title:"GSC Support", 
    description:"Consolation adds custom GSC scripting support for new modability.",
    img:"https://camo.githubusercontent.com/dd4e2e334b8aaf2429a2ca12ece70dfee1df537a5a121220407c17e52c69928b/68747470733a2f2f696d672e796f75747562652e636f6d2f76692f305a752d354739716463672f6d617872657364656661756c742e6a7067",
    alt:"alt"
  },
  {
    title:"In Game Console", 
    description:"Allows players to explore, discover and debug with console commands.",
    img:"https://camo.githubusercontent.com/dd4e2e334b8aaf2429a2ca12ece70dfee1df537a5a121220407c17e52c69928b/68747470733a2f2f696d672e796f75747562652e636f6d2f76692f305a752d354739716463672f6d617872657364656661756c742e6a7067",
    alt:"alt"
  },
    {
    title:"Borderless Support", 
    description:"Adds support for borderless, making the game more modern.",
    img:"https://camo.githubusercontent.com/dd4e2e334b8aaf2429a2ca12ece70dfee1df537a5a121220407c17e52c69928b/68747470733a2f2f696d672e796f75747562652e636f6d2f76692f305a752d354739716463672f6d617872657364656661756c742e6a7067",
    alt:"alt"
  },
  {
    title:"Raw Mouse Input", 
    description:"Raw input to provide more precision to players.",
    img:"https://camo.githubusercontent.com/dd4e2e334b8aaf2429a2ca12ece70dfee1df537a5a121220407c17e52c69928b/68747470733a2f2f696d672e796f75747562652e636f6d2f76692f305a752d354739716463672f6d617872657364656661756c742e6a7067",
    alt:"alt"
  }
]

const codeExample = `void main()
	{
		enable_dpi_awareness();
		srand(uint32_t(time(nullptr)));

		try
		{
#ifdef DEBUG
			//xlive::apply_early(); // attemp at patching xlive FIRST, before a debugger can attach
			MessageBoxA(NULL, "ATTACH DEBUGGER NOW", "DEBUG", MB_DEFBUTTON1);
#endif

			
			// attach here - patches already in place, xlive already patched

			if (!component_loader::post_start()) throw "post start failed";
			if (!component_loader::post_load()) throw "post load failed";
#ifdef DEBUG
			MessageBoxA(NULL, "GAME LOADED", "DEBUG", MB_DEFBUTTON1);
#endif
		}
		catch (std::string& error)
		{
			component_loader::pre_destroy();
			MessageBoxA(nullptr, error.data(), "ERROR", MB_ICONERROR);
		}
	}
}}`

export type {SocialLinks, SocialLink};
export {socialLinks, tileInformations, codeExample};