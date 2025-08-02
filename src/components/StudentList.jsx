// // src/components/StudentList.jsx
// import React, { useEffect, useState } from "react";

// const StudentList = () => {
//   const [students, setStudents] = useState([]);
//   const [selectedThana, setSelectedThana] = useState("");

//   useEffect(() => {
//     const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
//     setStudents(savedStudents);
//   }, []);

//   const uniqueThanas = [...new Set(students.map((s) => s.thana))];

//   const filteredStudents = selectedThana
//     ? students.filter((student) => student.thana === selectedThana)
//     : students;

//   return (
//     <div className="px-6 py-10">
//       <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
//         🎓 ছাত্র-ছাত্রী তালিকা
//       </h1>

//       {/* 🔍 Thana Filter Dropdown */}
//       <div className="max-w-sm mx-auto mb-6">
//         <label htmlFor="thana" className="block mb-2 font-medium text-gray-700">
//           🔍 থানাভিত্তিক ফিল্টার:
//         </label>
//         <select
//           id="thana"
//           value={selectedThana}
//           onChange={(e) => setSelectedThana(e.target.value)}
//           className="w-full p-2 border border-gray-300 rounded-md"
//         >
//           <option value="">-- সব থানা --</option>
//           {uniqueThanas.map((thana, index) => (
//             <option key={index} value={thana}>
//               {thana}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* 🧑‍🎓 Student List */}
//       {filteredStudents.length === 0 ? (
//         <p className="text-center text-gray-600">
//           এই থানায় কোনো ছাত্র-ছাত্রী রেজিস্টার করেনি।
//         </p>
//       ) : (
//         <div className="grid md:grid-cols-2 gap-6">
//           {filteredStudents.map((student, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow-md p-6 border border-green-100"
//             >
//               <h2 className="text-xl font-semibold text-green-700 mb-2">
//                 {student.name}
//               </h2>
//               <p><span className="font-semibold">📚 শ্রেণি:</span> {student.class}</p>
//               <p><span className="font-semibold">📍 ঠিকানা:</span> {student.address}</p>
//               <p><span className="font-semibold">🏢 থানা:</span> {student.thana || "উল্লেখ করা হয়নি"}</p>
//               <p className="flex items-center gap-2">
//                 <span className="font-semibold">📞 মোবাইল:</span> {student.phone}
//                 <a
//                   href={`tel:${student.phone}`}
//                   className="text-green-600 hover:text-green-800 underline"
//                 >
//                   📞 কল করুন
//                 </a>
//               </p>
//               <p><span className="font-semibold">🧠 প্রয়োজনীয় বিষয়:</span> {student.subjectNeed || "উল্লেখ করা হয়নি"}</p>
//               <p><span className="font-semibold">⏰ পছন্দের সময়:</span> {student.timePreference || "উল্লেখ করা হয়নি"}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default StudentList;










import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import db from "../utlis/firebase";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      const querySnapshot = await getDocs(collection(db, "students"));
      const studentList = querySnapshot.docs.map((doc) => doc.data());
      setStudents(studentList);
    };

    fetchStudents();
  }, []);

  return (
    <div className="px-6 py-10">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
        🎓 ছাত্র-ছাত্রী তালিকা
      </h1>

      {students.length === 0 ? (
        <p className="text-center text-gray-600">কোনো ছাত্র-ছাত্রী এখনো রেজিস্টার করেনি।</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {students.map((student, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-green-100">
              <h2 className="text-xl font-semibold text-green-700 mb-2">{student.name}</h2>
              <p><span className="font-semibold">📚 শ্রেণি:</span> {student.class}</p>
              <p><span className="font-semibold">📍 ঠিকানা:</span> {student.address}</p>
              <p><span className="font-semibold">🏢 থানা:</span> {student.thana}</p>
              <p><span className="font-semibold">📞 মোবাইল:</span> {student.phone}</p>
              <p><span className="font-semibold">🧠 প্রয়োজনীয় বিষয়:</span> {student.subjectNeed}</p>
              <p><span className="font-semibold">⏰ পছন্দের সময়:</span> {student.timePreference}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentList;
