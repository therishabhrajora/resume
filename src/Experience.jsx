function Experience() {
  return (
    <>
      <div>
        <div className="font-serif font-semibold text-xl border-t border-b bg-gray-200 text-center border-black">
          Training
        </div>
        <div className=" w-[100%] py-1">
          <div className="flex justify-between">
            <div>
              <div className="text-base font-serif font-semibold">
                Ducat India
              </div>
              <div className="italic font-mono">
                Trainee as Java Full Stack Developer
              </div>
            </div>
            <div>
              <div className="text-base  font-Vollkorn  font-semibold">
                <div className="text-right">April 2024 - Oct. 2024</div>
              </div>
              <div className="italic font-mono text-right">
                Ghaziabad, Utter Pradesh
              </div>
            </div>
          </div>
          <div className="px-10 py-2">
            {/* <li>Designed and implemented full stack web applications using Java, Spring Boot, Hibernate, and React.js.</li>
            <li> Managed and optimized databases using MySQL and MongoDB, ensuring efficient data storage and retrieval.</li>
            <li>Created RESTful APIs to facilitate communication between the front-end and back-end systems.</li>
            <li>Built responsive and user-friendly interfaces using HTML, CSS, JavaScript, and React.js.</li> */}
            <li>
              Designed REST APIs in Spring Boot and validated endpoints with{" "}
              <strong>Postman</strong>.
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
        </div>
      </div>
    </>
  );
}

export default Experience;
