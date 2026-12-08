function Certificates() {
  return (
    <div>
      <div className=" font-semibold text-xl border-b       border-black">
        Certificates
      </div>
      <div className=" flex items-start flex-col">
        <div className="">
          <span className="mr-2 hover:underline ml-2  text-lg text-blue-700 no-underline">
            <a className="no-underline text-black" href="https://drive.google.com/file/d/1vv83W-b3lAoqBX7pcYnpO0gL530ql9Vj/view?usp=sharing">
              {" "}
              Java Full Stack Development Certification – Ducat India
            </a>
          </span>
        </div>
        <div className=" no-underline">
          <span className="mr-2 ml-2  text-lg text-blue-700">
            <a className="no-underline text-black" href="https://drive.google.com/file/d/1YSL-ieMALFK30sXtB3qkAa1rWHRNizTs/view?usp=sharing">
              {" "}
              Responsive Web Designing Certification – HTML & CSS
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Certificates;
