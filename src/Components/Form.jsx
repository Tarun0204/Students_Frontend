const Form = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-6">
        Student Registration
      </h2>

      <form className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">
            Student Name
          </label>
          <input
            type="text"
            placeholder="Enter student name"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Age
          </label>
          <input
            type="number"
            placeholder="Enter age"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Gender
          </label>
          <select className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter email"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            City
          </label>
          <input
            type="text"
            placeholder="Enter city"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Add Student
        </button>

      </form>
    </div>
  );
};

export default Form;