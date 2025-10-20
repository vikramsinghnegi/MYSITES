
import ibgroup from "/src/assets/images/ib-group-desktop.webp";
import mementoo from "/src/assets/images/memento-square.webp";
import acc from "/src/assets/images/acc-square.webp";
import thirty from "/src/assets/images/THIRTY.webp";
import sunnyside from "/src/assets/images/sunnyside-desktop.webp";

import scroll from "/src/assets/images/godaddy-square.webp";


import vision from "/src/assets/images/your vision.webp";


import Projects from "../ui/Projects";
import Heading from "../ui/Heading";

export default function Works({ forwardedRef }) {
  return (
    <section
      ref={forwardedRef}
      id="works"
      className=" nav-change overflow-hidden my-[10%]"
    >
      <Heading title="Projects"/>
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">


        {/* Project #1 */}
        <div className="col-span-1 md:col-span-12">
          <Projects
            link="https://docs-main-using-motion.vercel.app/"
            img={ibgroup}
            alt="DOCS"
            name="docs"
            type="Web Design • Frontend Development"
            year="2023"
            tools="React"
            source="github.com "
          />
        </div>

        {/* Project #2 */}
        <div className="col-span-1 md:col-span-6">
          <Projects
            link="https://viscraft.netlify.app/"
            img={vision}
            alt="s"
            name="VisCraft-Studios"
            type="Frontend Development"
            year="2023"
            tools="Html • Css"
            source="github.com "
          />
        </div>

        {/* Project #3 */}
        <div className="col-span-1 md:col-span-6 ">
          <Projects
            link="https://design-studio-c9a3.vercel.app/"
            img={acc}
            alt="design-studio"
            name="design-studio"
            type="Web Design • Frontend Development"
            year="2023"
            tools="Html • Css "
            source="github.com"
          />
        </div>

        {/* Project #4 */}
        <div className="col-span-1 md:col-span-6">
          <Projects
            link="https://cynthiaugwu-mainclone.netlify.app/"
            img={sunnyside}
            alt="Cynthia Ugwu"
            name="Cynthia Ugwu"
            type="Frontend Development"
            year="2023"
            tools="Html • Css • JavaScript"
            source="github.com"
          />
        </div>

        {/* Project #5 */}
        <div className="col-span-1 md:col-span-6">
          <Projects
            link="https://lovely-cucurucho-4b0bd2.netlify.app/"
            img={thirty}
            alt="THIRTY SIX "
             name="THIRTY SIX"
            type="Frontend Development"
            year="2022"
            tools="Html • React  • JavaScript • TailwindCSS"
            source="github.com"
          />
        </div>

         <div className="col-span-1 md:col-span-6">
          <Projects
            link="https://shoeswebsitefree.netlify.app/"
            img={mementoo}
            alt="shoeswebsitefree"
            name="shoes websitefree"
            type="Frontend Development"
            year="2022"
            tools="Html Css • JavaScript"
            source="github.com"
          />
        </div>

       


         <div className="col-span-1 md:col-span-6">
          <Projects
            link="https://gsap-scroll-trigger-website-clone.vercel.app/"
            img={scroll}
            alt="gsap-scroll-trigger"
            name="gsap-scroll-trigger"
            type="Frontend Development"
            year="2023"
            tools="Html • TailwindCSS • JavaScript"
            source="github.com"
         
          />
        </div>


      </div>
    </section>
  );
}


