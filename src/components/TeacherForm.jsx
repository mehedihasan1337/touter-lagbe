// // src/components/TeacherForm.jsx
// import React, { useState } from "react";

// const TeacherForm = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     address: "",
//     phone: "",
//     qualification: "",
//     isJobHolder: "",
//     jobInstitution: "",
//     experience: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };
  

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Submitted Data:", formData);

//     // Save to localStorage
//     const existingData = JSON.parse(localStorage.getItem("teachers")) || [];
//     localStorage.setItem("teachers", JSON.stringify([...existingData, formData]));

//     // Clear form
//     setFormData({
//       name: "",
//       address: "",
//       phone: "",
//       qualification: "",
//       isJobHolder: "",
//       jobInstitution: "",
//       experience: "",
//     });

//     alert("✅ শিক্ষক রেজিস্ট্রেশন সফল হয়েছে!");
//   };

//   return (
//     <div className="bg-purple-50 shadow-lg rounded-xl p-6 max-w-xl mx-auto mt-6">
      // <form onSubmit={handleSubmit} className="space-y-4">
      //   <input
      //     type="text"
      //     name="name"
      //     placeholder="👤 নাম"
      //     value={formData.name}
      //     onChange={handleChange}
      //     className="w-full p-2 border rounded"
      //     required
      //   />

      //   <input
      //     type="text"
      //     name="address"
      //     placeholder="📍 ঠিকানা"
      //     value={formData.address}
      //     onChange={handleChange}
      //     className="w-full p-2 border rounded"
      //     required
      //   />

      //   <input
      //     type="tel"
      //     name="phone"
      //     placeholder="📞 ফোন নাম্বার"
      //     value={formData.phone}
      //     onChange={handleChange}
      //     className="w-full p-2 border rounded"
      //     required
      //   />

      //   <input
      //     type="text"
      //     name="qualification"
      //     placeholder="🎓 শিক্ষাগত যোগ্যতা"
      //     value={formData.qualification}
      //     onChange={handleChange}
      //     className="w-full p-2 border rounded"
      //   />

      //   <select
      //     name="isJobHolder"
      //     value={formData.isJobHolder}
      //     onChange={handleChange}
      //     className="w-full p-2 border rounded"
      //   >
      //     <option value="">📌 আপনি কি চাকরিজীবী?</option>
      //     <option value="Student">🧑‍🎓 না, আমি ছাত্র</option>
      //     <option value="Job Holder">💼 হ্যাঁ, আমি চাকরি করি</option>
      //   </select>

      //   {formData.isJobHolder === "Job Holder" && (
      //     <input
      //       type="text"
      //       name="jobInstitution"
      //       placeholder="🏢 কোথায় চাকরি করেন?"
      //       value={formData.jobInstitution}
      //       onChange={handleChange}
      //       className="w-full p-2 border rounded"
      //     />
      //   )}

      //   <input
      //     type="text"
      //     name="experience"
      //     placeholder="📘 আগে পড়ানোর অভিজ্ঞতা (যদি থাকে)"
      //     value={formData.experience}
      //     onChange={handleChange}
      //     className="w-full p-2 border rounded"
      //   />

      //   <button
      //     type="submit"
      //     className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800"
      //   >
      //     ✅ সাবমিট করুন
      //   </button>
      // </form>
//     </div>
//   );
// };

// export default TeacherForm;




import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import db from "../utlis/firebase"

const TeacherForm = () => {
  const [teacher, setTeacher] = useState({
    name: "",
    class: "",
    address: "",
    thana: "",
    phone: "",
    subjectNeed: "",
    timePreference: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeacher((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "teachers"), {
        ...teacher,
        createdAt: new Date(),
      });
      alert("✅ রেজিস্ট্রেশন সফল হয়েছে!");
      setTeacher({
        name: "",
        class: "",
        address: "",
        thana: "",
        phone: "",
        subjectNeed: "",
        timePreference: "",
      });
    } catch (error) {
      console.error("❌ ডেটা পাঠাতে সমস্যা:", error);
      alert("❌ রেজিস্ট্রেশন ব্যর্থ হয়েছে!");
    }
  };

  return (
          <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="👤 নাম"
          value={teacher.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="address"
          placeholder="📍 ঠিকানা"
          value={teacher.address}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="📞 ফোন নাম্বার"
          value={teacher.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="qualification"
          placeholder="🎓 শিক্ষাগত যোগ্যতা"
          value={teacher.qualification}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <select
          name="isJobHolder"
          value={teacher.isJobHolder}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">📌 আপনি কি চাকরিজীবী?</option>
          <option value="Student">🧑‍🎓 না, আমি ছাত্র</option>
          <option value="Job Holder">💼 হ্যাঁ, আমি চাকরি করি</option>
        </select>

        {teacher.isJobHolder === "Job Holder" && (
          <input
            type="text"
            name="jobInstitution"
            placeholder="🏢 কোথায় চাকরি করেন?"
            value={teacher.jobInstitution}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        )}

        <input
          type="text"
          name="experience"
          placeholder="📘 আগে পড়ানোর অভিজ্ঞতা (যদি থাকে)"
          value={teacher.experience}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800"
        >
          ✅ সাবমিট করুন
        </button>
      </form>
  );
};

export default TeacherForm;
