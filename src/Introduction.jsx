import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaUserLarge } from "react-icons/fa6";

function Introduction() {
  return (
    <>
      <div className="">
        <div className="uppercase text-center text-5xl font-bold font-sans">rishabh rajora</div>
        <div className="flex flex-col items-center text-sm">
          <div className="flex flex-col items-center gap-2 text-blue-600">
            <div className="flex gap-2">
              <div className="text-black">📞 9548950029</div>
              <div>
                ✉️{" "}
                <a
                  href="mailto:rishabhrajora20@gmail.com"
                  className="underline text-blue-600"
                >
                  rishabhrajora20@gmail.com
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1">
                <FaGithub />
                <a
                  className="underline"
                  href="https://github.com/therishabhrajora"
                >
                  /therishabhrajora
                </a>
              </div>
              <div className="flex items-center gap-1">
                <FaUserLarge />
                <a
                  className="underline"
                  href="https://rishabhrajoraportfolio.netlify.app/"
                >
                  /rishabhportfolio
                </a>
              </div>
              <div className="flex items-center gap-1">
                <FaLinkedin />
                <a
                  className="underline"
                  href="https://www.linkedin.com/in/therishabhrajora"
                >
                  linkedin.com/in/therishabhrajora/
                </a>
              </div>
            </div>
            <div className="flex gap-3">
            </div>
          </div>
        </div>


      </div>
      <div className="mt-2">
        {/* <div className="font-semibold text-lg border-b      border-black">
            Summary
          </div> */}
        <div className="mx-4">

          Java Full Stack Developer with hands-on experience and a strong foundation in Java, Spring Boot, RESTful APIs, React.js, JavaScript, and MySQL. Skilled in developing scalable backend applications, designing REST APIs, implementing authentication and authorization, and integrating frontend and backend systems. Good understanding of OOP concepts, database design, problem-solving, and software development practices. Passionate about building efficient, maintainable applications and continuously learning modern technologies to deliver business-oriented solutions.

        </div>
      </div>
    </>
  );
}

export default Introduction;
