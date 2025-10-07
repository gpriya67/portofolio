import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdPhonePortrait } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";

const experiences = [
  {
    company: "Azero Tech, Software company in Vellore,",
    startDate: "2024-01-01",
    endDate: null,
    duties: [
      "Developed and optimized responsive web interfaces using React.js and Tailwind CSS, ensuring seamless user experiences across devices.",
      "Integrated RESTful APIs and efficiently managed asynchronous data fetching using Axios and React Query.",
      "Enhanced application performance by implementing lazy loading, code-splitting, and state optimization with React hooks.",
      "Collaborated closely with backend teams to align API structures with frontend data needs, improving development speed and data accuracy",
      "Built reusable UI components and established a design system for consistency and scalability",
      "Implemented form validation and error handling using Formik and Yup, improving usability and data integrity",
    ],
  },
];

const getDuration = (start, end) => {
  const startDate = new Date(start);
  const endDate = end ? new Date(end) : new Date();
  let diffTime = Math.abs(endDate - startDate);
  let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const years = Math.floor(diffDays / 365);
  const remainingDays = diffDays % 365;
  const months = Math.floor(remainingDays / 30.4375);
  const parts = [];
  if (years > 0) parts.push(`${years} yr`);
  if (months > 0) parts.push(`${months} mo`);
  return parts.join(" ").trim();
};

const formatDateRange = (start, end) => {
  const startYear = start.slice(0, 4);
  const endText = end ? end.slice(0, 4) : "Present";
  return `${startYear} - ${endText}`;
};

// --- COMPONENT ---
const Resume = () => {
  const summaryTimeline = [
    {
      label: "Location",
      value: "Vellore,TamilNadu",
      icon: <IoLocationOutline />,
    },
    { label: "Phone", value: "+91 9500553660", icon: <IoMdPhonePortrait /> },
    {
      label: "Email",
      value: "priyasangee37@gmail.com",
      icon: <MdOutlineMail />,
    },
    /*  { label: "Education", value: "B.TECH - Computer Science (2019 - 2023)" }, */
  ];

  const course = [
    { id: 1, course: "Data Structures & Algorithms" },
    { id: 2, course: "Database Management Systems" },
    { id: 3, course: "Data Structures & Algorithms" },
    { id: 4, course: "Operating Systems" },
    { id: 5, course: "Computer Networks" },
    { id: 6, course: "Web Development" },
  ];

  return (
    <div className="">
      <main className="max-w-6xl mx-auto px-5 py-5 bg-opacity-70 bg-black  mt-[3%]">
        <h1 className="text-2xl md:text-4xl text-nowrap font-bold text-primary  font-clashmb-8 pb-4">
          CHECK MY RESUME
        </h1>

        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-2/3 space-y-10">
            <section>
              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-4">
                Summary
              </h2>
              <div className="relative border-l-2 border-gray-700 pl-6 space-y-6">
                <div>
                  <span className="absolute -left-3 top-0 w-5 h-5  bg-secondary rounded-full"></span>
                  <h4 className=" section-title text-2xl text-secondary mb-4">
                    Priya
                  </h4>
                </div>
                <p className=" text-primary font-clash font-medium">
                  Innovative and results-driven FrontEnd Developer with
                  expertise in javascript,react.js. Skilled in designing and
                  developing scalable, high-performance frontEnd solutions,
                  ensuring secure and efficient API development. Passionate
                  about full-stack development, pipelines, and software
                  engineering best practices. Committed to building robust,
                  maintainable, and impactful solutions.
                </p>
                {summaryTimeline.map((item, index) => (
                  <div key={index} className=" leading-none ">
                    <p className="text-gray-300 flex gap-2">
                      <span className="font-semibold font-clash text-secondary">
                        {item.icon}
                      </span>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <h4 className=" section-title text-2xl text-primary font-bold font-clash mb-4 mt-3">
                Education
              </h4>
              <div className="relative border-l-2 border-gray-700 pl-6 space-y-6 ">
                <div>
                  <span className="absolute -left-3 top-0 w-5 h-5  bg-secondary rounded-full"></span>
                </div>
                <p className=" text-secondary font-clash text-2xl font-bold">
                  B.Sc.Computer Science
                </p>
                <span className="text-secondary">2021 - 2024</span>
                <p className=" text-primary font-clash font-medium">
                  {" "}
                  M.M.E.S WOMEN’S ARTS AND SCIENCE COLLEGE, MELVISHARAM
                </p>
                <p className=" text-primary font-clash font-medium">
                  Relevant Coursework:
                </p>
                <div className=" text-primary text-[12px] font-clash font-medium  flex flex-wrap gap-5 mt-3 mb-3 ">
                  {course.map((cor, i) => (
                    <div key={i} className="  ">
                      <span className="px-1 py-1 rounded-3xl bg-primary  bg-opacity-10  ">
                        {cor.course}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative border-l-2 border-gray-700 pl-6 space-y-6 ">
                <div>
                  <span className="absolute -left-3 top-0 w-5 h-5  bg-secondary rounded-full"></span>
                </div>
                <p className=" text-secondary font-clash text-2xl font-bold">
                  Higher Secondary (HSC)
                </p>
                {/*  <span className="text-secondary">2019 - 2020</span> */}
                <p className=" text-primary  font-clash font-medium">
                  Sri Ramakrishna BHEL higher secondary
                </p>
                <span className=" text-primary font-clash font-medium">
                  Score:79%
                </span>
              </div>

              <div className="relative border-l-2 border-gray-700 pl-6 space-y-6 ">
                <div>
                  <span className="absolute -left-3 top-0 w-5 h-5  bg-secondary rounded-full"></span>
                </div>
                <p className=" text-secondary text-2xl font-clash font-bold">
                  Academic Projects
                </p>
                <span className="text-secondary text-2xl font-clash font-bold ">
                  Movie Recommender System
                </span>
                <p className=" text-primary font-medium font-clash">
                  Designed the interface to include input options for user
                  preferences such as genre, ratings, actors, etc. 🎬
                </p>
                <p className=" text-primary font-medium font-clash">
                  Implemented functionality to capture user input and trigger
                  the recommendation process. 🖱️
                </p>
                <p className=" text-primary font-medium font-clash">
                  Ensured the interface is intuitive and user-friendly for
                  seamless interaction. 💻
                </p>
                <p className=" text-primary font-medium font-clash">
                  Utilized the Fuzzy C-Means clustering algorithm to group
                  movies based on their attributes. 🎥
                </p>
              </div>
            </section>
          </div>

          <div className="md:w-2/3 space-y-10">
            <section>
              <h2 className="section-title text-2xl text-primary mb-4 font-clash font-bold">
                Professional Experience
              </h2>

              <div className="relative border-l-2 border-gray-700 pl-6 space-y-8">
                <div className="flex gap-3">
                  <span className="absolute -left-3 top-0 w-5 h-5  bg-secondary rounded-full"></span>

                  <h2 className="section-title font-clash text-2xl text-secondary mb-4 flex ">
                    Developer
                    <span
                      className="w-3 h-3 bg-green-500 rounded-full ml-3 mt-4 animate-blink"
                      title="Currently Active"
                    ></span>
                  </h2>
                </div>
                {experiences.map((exp, index) => (
                  <div key={index} className="relative">
                    <div className="text-sm font-semibold font-clash text-secondary flex justify-between items-center">
                      <span>{formatDateRange(exp.startDate, exp.endDate)}</span>
                      <span className="text-sm font-normal text-gray-400">
                        ({getDuration(exp.startDate, exp.endDate)})
                      </span>
                    </div>
                    <p className="text-gray-400 italic mb-2">{exp.company}</p>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      {exp.duties.map((duty, i) => (
                        <li key={i}>{duty}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Resume;
