import React, { useState } from "react";

const OfflineChallan = () => {
  const [formData, setFormData] = useState({
    institution: "",
    projectId: "",
    postApplied: "",
    testCenter: "",
    name: "",
    fatherName: "",
    cnic: "",
    gender: "",
    dob: "",
    postalAddress: "",
    permanentAddress: "",
    phone: "",
    mobile: "",
    religion: "",
    englishFluent: "",
    domicile: "",
    education: [
      {
        degree: "Matric / Equivalent",
        specialization: "",
        year: "",
        obtained: "",
        total: "",
        board: "",
      },
      {
        degree: "Intermediate",
        specialization: "",
        year: "",
        obtained: "",
        total: "",
        board: "",
      },
      {
        degree: "Bachelor",
        specialization: "",
        year: "",
        obtained: "",
        total: "",
        board: "",
      },
      {
        degree: "Master / M.Phil / PhD",
        specialization: "",
        year: "",
        obtained: "",
        total: "",
        board: "",
      },
      {
        degree: "Diploma / Certificate",
        specialization: "",
        year: "",
        obtained: "",
        total: "",
        board: "",
      },
    ],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEducationChange = (index, field, value) => {
    const newEdu = [...formData.education];
    newEdu[index][field] = value;
    setFormData({ ...formData, education: newEdu });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Form Data:", formData);
    alert("Form submitted successfully! Check console for data.");
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg mt-6">
      <h1 className="text-2xl font-bold text-center mb-6">
        CTS Application Form (Offline) Download
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Institution Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold">Name of Institution</label>
            <input
              type="text"
              name="institution"
              value={formData.institution}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>
          <div>
            <label className="block font-semibold">Project ID</label>
            <input
              type="text"
              name="projectId"
              value={formData.projectId}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            />
          </div>
        </div>

        {/* Post + Center */}
        <div>
          <label className="block font-semibold">Post Applied For</label>
          <input
            type="text"
            name="postApplied"
            value={formData.postApplied}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Choose Test Center</label>
          <select
            name="testCenter"
            value={formData.testCenter}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          >
            <option value="">Select</option>
            <option value="ISB/RWP">ISB / RWP</option>
            <option value="Lahore">Lahore</option>
            <option value="Peshawar">Peshawar</option>
            <option value="Karachi">Karachi</option>
            <option value="Quetta">Quetta</option>
          </select>
        </div>

        {/* Personal Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="fatherName"
            placeholder="Father’s Name"
            value={formData.fatherName}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            name="cnic"
            placeholder="CNIC"
            value={formData.cnic}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        </div>

        {/* Academic Info */}
        <h2 className="font-bold text-lg mt-4 mb-2">Academic Information</h2>
        <div className="overflow-x-auto">
          <table className="w-full border text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Degree</th>
                <th className="border p-2">Specialization</th>
                <th className="border p-2">Year</th>
                <th className="border p-2">Obtained Marks</th>
                <th className="border p-2">Total Marks</th>
                <th className="border p-2">Board / University</th>
              </tr>
            </thead>
            <tbody>
              {formData.education.map((edu, i) => (
                <tr key={i}>
                  <td className="border p-2">{edu.degree}</td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={edu.specialization}
                      onChange={(e) =>
                        handleEducationChange(
                          i,
                          "specialization",
                          e.target.value
                        )
                      }
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) =>
                        handleEducationChange(i, "year", e.target.value)
                      }
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={edu.obtained}
                      onChange={(e) =>
                        handleEducationChange(i, "obtained", e.target.value)
                      }
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={edu.total}
                      onChange={(e) =>
                        handleEducationChange(i, "total", e.target.value)
                      }
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={edu.board}
                      onChange={(e) =>
                        handleEducationChange(i, "board", e.target.value)
                      }
                      className="w-full p-1 border rounded"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default OfflineChallan;
