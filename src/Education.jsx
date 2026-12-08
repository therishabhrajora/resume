function Education() {
  return (
    <>
      <div>
        <div className="font-semibold text-lg border-b       border-black">
          Education
        </div>
        <div className=" w-[100%] py-1 flex flex-col gap-1 pl-4">
          <div className=" flex justify-between">
            <div>
              <div className="text-base font-semibold">
                Noida Institute of Engineering Technology, Greater Noida
              </div>
              <div className="text-sm">Master in Computer Application ( MCA )</div>
            </div>
            <div>
              <div className="text-base font-semibold">
                <div className="text-right">2024 - 2026</div>
              </div>
              <div className="text-right">CGPA : 8.3</div>
            </div>
          </div>
          <div className=" flex justify-between">
            <div>
              <div className="text-base font-semibold">
                Deshbandhu College, Delhi University
              </div>
              <div className="text-sm">
                Bachelor of Science in Physical Science with Computer Science
              </div>
            </div>
            <div>
              <div className="text-base   font-semibold">
                <div className="text-right"> 2020 - 2023</div>
              </div>
              <div className="text-right">CGPA : 8.227</div>
            </div>
          </div>

          {/* <div className="flex justify-between">
            <div>
              <div className="text-base font-semibold">Ducat India</div>
              <div className="">
                Trainee as Java Full Stack Developer
              </div>
            </div>
            <div>
              <div className="text-base     font-semibold">
                <div className="text-right">2024 - 2024</div>
              </div>
              <div className="  text-right">
                Ghaziabad, Utter Pradesh
              </div>
            </div>
          </div> */}
          {/* <div className="px-10">
            <li>Designed and implemented full stack web applications using Java, Spring Boot, Hibernate, and React.js.</li>
            <li> Managed and optimized databases using MySQL and MongoDB, ensuring efficient data storage and retrieval.</li>
            <li>Created RESTful APIs to facilitate communication between the front-end and back-end systems.</li>
          </div> */}
        </div>
      </div>
    </>
  );
}

export default Education;
