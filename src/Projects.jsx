function Projects() {
  return (
    <div>
      <div className="  font-semibold text-xl   border-b     border-black">
        Projects
      </div>
      <div className=" w-[100%] space-y-5 py-4">
        <div className="">
          <div className="flex justify-between">
            <div className="space-x-5">
              <span className="text-base font-semibold">
                MoneySpendWise: AI-Driven Financial Tracker
              </span>
              &nbsp;|
              <span className="">
              Java, Spring Boot, Spring Security, JWT, MongoDB, AI Integration
              </span>
              <span className="text-sm  hover:underline font-bold underline text-blue-700">
                <a href="https://moneyspendwise.netlify.app/" className="ml-2">
                  Link
                </a>
              </span>
            </div>
            <div className="text-base font-semibold">
              <div className="text-right">June 2026 - Aug 2026</div>
            </div>
          </div>
          <div className="px-10 py-2">
            <li>
              Developed an AI-powered personal finance management system using
               Spring Boot and ReactJS, utilizing JWT (JSON Web Tokens) to secure
              user registration.
            </li>
            <li>
              Implemented robust security architectures including  field-level data encryption 
              and BCrypt password hashing to strictly guarantee the confidentiality of sensitive financial transactions.
            </li>
            <li>
              Integrated an AI predictive analytics engine to parse natural spending habits, auto-categorize
              unstructured inputs, and provide dynamic, automated monthly financial budget summaries.
            </li>
            <li>
              Engineered an interactive AI financial chatbot utilizing AI tools 
              and Spring AI ChatClient, allowing users to converse naturally with an assistant to log data,
              query historical habits, and fetch live budgeting advice without reload lags.
            </li>
          </div>
        </div>

        <div className="">
          <div className="flex justify-between">
            <div className="space-x-5">
              <span className="text-base font-semibold">
                iAttend : The Attendance Manager
              </span>
              &nbsp;|&nbsp;
              <span className="   ">Java | Spring Boot | MySQL | React.js</span>
              <span className="text-sm   mr-2 hover:underline font-bold underline text-blue-700">
              
                <a
                href="https://iattendapp.netlify.app/"
                className="ml-5"
                >
                  Link
                </a>
              </span>
            </div>
            <div className="text-base font-semibold">
              <div className="text-right">Sept 2025 - Oct 2025</div>
            </div>
          </div>
          <div className="px-10">
            <li>
              Developed a full-stack Attendance Management System to automate
              student and teacher attendance tracking.
            </li>
            <li>
              Implemented secure authentication using JWT and role-based
              dashboards for Admin and Teachers.
            </li>
            <li>
              Designed RESTful APIs for user registration, login, attendance
              marking, and report generation
            </li>
            <li>
              Integrated data visualization to display attendance trends,
              top-performing students, and absentee patterns.
            </li>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
