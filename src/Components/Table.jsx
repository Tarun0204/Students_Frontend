const Table = () => {

  const students = [
    {
      student_id: 1,
      student_name: 'Rahul',
      age: 22,
      gender: 'Male',
      email: 'rahul@gmail.com',
      city: 'Vizag'
    },
    {
      student_id: 2,
      student_name: 'Priya',
      age: 21,
      gender: 'Female',
      email: 'priya@gmail.com',
      city: 'Hyderabad'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-6">
        Students List
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full text-left border-collapse">

          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Age</th>
              <th className="p-3 border">Gender</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">City</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.student_id}>
                <td className="p-3 border">
                  {student.student_id}
                </td>

                <td className="p-3 border">
                  {student.student_name}
                </td>

                <td className="p-3 border">
                  {student.age}
                </td>

                <td className="p-3 border">
                  {student.gender}
                </td>

                <td className="p-3 border">
                  {student.email}
                </td>

                <td className="p-3 border">
                  {student.city}
                </td>

                <td className="p-3 border">
                  <div className="flex gap-2">
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded">
                      Edit
                    </button>

                    <button className="bg-red-600 text-white px-3 py-1 rounded">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
};

export default Table;