function Skills() {
  return (
    <>
      <div>
        <div className="font-serif font-semibold text-xl border-b border-t bg-gray-200 text-center border-black">
          Technical Skills
        </div>
        <div className=" w-[100%] px-5 py-1 mb-4 list-none">
          <li className="capitalize">
            <strong>Databases:</strong> MySQL, Microsoft SQL Server, MongoDB
          </li>
          <li className="capitalize">
            <strong>API Testing Tools:</strong> Postman, Swagger
          </li>
          <li className="capitalize">
            <strong>Analytical Tools:</strong> MS Excel, Google Sheets
          </li>
          <li className="capitalize">
            <strong>Languages:</strong> Java (Core + Advanced), SQL, JavaScript,
            HTML5, CSS3
          </li>
          <li className="capitalize">
            <strong>Frameworks/Technologies:</strong> Spring Boot, Hibernate,
            Servlets, React.js
          </li>
          <li className="capitalize">
            <strong>Developer Tools:</strong> IntelliJ IDEA, Eclipse, VS Code,
            Git, Docker
          </li>
          <li className="capitalize">
            <strong>Deployment:</strong> Netlify, Vercel, Render
          </li>
        </div>
        <div className="font-serif font-semibold text-xl border-b border-t bg-gray-200 text-center border-black">
          Soft Skills
        </div>
        <div className=" w-[100%] px-5 py-1 list-none">
          <div>
            <b>Communication</b> :Can explain technical ideas clearly to both
            technical and non-technical people
          </div>
          <div>
            <b> Problem-Solving:</b> Comfortable tackling coding challenges
          </div>
          <div>
            <b>Time Management: </b> Meets project deadlines,Handles multiple
            features/modules simultaneously
          </div>
          <div>
            <b>Adaptability & Learning Mindset: </b>Learns new frameworks/tools
            as needed
          </div>
          <div>
            <b>Teamwork: </b>Works well in group projects or GitHub
            collaborations.
          </div>

          {/* <li>Analytical Thinking & Troubleshooting</li>
          <li>Clear Communication with Technical/Non-technical Users</li>
          <li>Customer Service Mindset</li>
          <li>Adaptability & Fast Learning</li>
          <li>Team Collaboration</li> */}
        </div>
      </div>
    </>
  );
}

export default Skills;
