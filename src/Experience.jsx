function Experience() {
  return (
    <>
      <div>
        <div className=" font-semibold text-xl   border-b     border-black">
          Work Experience
        </div>
        <div className=" w-[100%] py-1">
          <div className="flex justify-between">
            <div>
              <span className="text-base  font-semibold">
                Amdox Technologies
              </span>
              <span className=" ml-4">Java Full Stack Developer Intern</span>
            </div>
            <div>
              <div className="text-base  font-semibold">
                <div className="text-right">Nov 2025 - Feb 2026</div>
              </div>
            </div>
          </div>
          <div className="px-10 py-2">
            <li>
              Engineered a full-stack Task Management Application (10 modules)
              using Spring Boot and React.js.
            </li>
            <li>
              Developed REST APIs for task assignment, tracking, and priority
              management.
            </li>
            {/* <li>
            Designed loosely coupled backend modules with clear separation of concerns following microservices architecture principles.
            </li> */}
            <li>
              Implemented secure authentication and authorization using Spring
              Security & JWT.
            </li>
            <li>
              Optimized SQL queries and CRUD operations, improving system
              performance by 20%.
            </li>
            <li>
              Applied proper exception handling and API integration.
            </li>
           
          </div>
        </div>
        {/* <div className=" font-semibold text-xl   border-b     border-black">
          Training
        </div>
        <div className=" w-[100%] py-1">
          <div className="flex justify-between">
            <div>
              <span className="text-base  font-semibold">Ducat India</span>
              <span className=" ml-4">Trainee as Java Full Stack Developer</span>
            </div>
            <div>
              <div className="text-base  font-semibold">
                <div className="text-right">April 2024 - Oct. 2024</div>
              </div>
              <div className="text-right">Ghaziabad, Utter Pradesh</div>
            </div>
          </div>
          <div className="px-10 py-2">
            <li>
              Designed <b>REST APIs in Spring Boot</b> and validated endpoints
              with <strong>Postman</strong>.
            </li>
            <li>
              Created & optimized relational schemas in <strong>MySQL</strong>{" "}
              for performance.
            </li>
            <li>
              Worked on bug-fixing, debugging, and error-handling in backend
              systems.
            </li>
            <li>
              Built front-end components using <strong>React.js</strong> for
              responsive UI.
            </li>
          </div>
        </div> */}
      </div>
    </>
  );
}

export default Experience;
