import Achievements from "./Achievements";
import Activities from "./Achievements";
import "./App.css";
import Certificates from "./Certificates";
import Education from "./Education";
import Experience from "./Experience";
import Introduction from "./introduction";
import Projects from "./Projects";
import RelavantWork from "./RelavantWork";
import Skills from "./Skills";

function App() {
  return (
    <>
      <div className="w-[100%] flex flex-col gap-2 font-sans">
        <Introduction />
        <div className="">
          <Education />
          <Experience />
          <Projects />
          <Skills />
          <RelavantWork />
          <Certificates />
          {/* <Achievements /> */}

        </div>
      </div>
    </>
  );
}

export default App;
