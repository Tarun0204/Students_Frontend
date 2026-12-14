import { useState, useEffect } from 'react';
import axios from 'axios';
import BASE_URL from './api';

const Table = ({ refresh, onEdit }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/students`);
        setStudents(response.data.data);
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };

    fetchStudents();
  }, [refresh]);

  const handleDelete = async (studentId) => {
    try {
      await axios.delete(`${BASE_URL}/students/${studentId}`);
      setStudents(students.filter(student => student.student_id !== studentId));
      alert('Student deleted successfully');
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-6">
        Students List
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full text-left border-collapse">

          <thead>
            <tr className="bg-gray-100">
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
                    <button className="bg-yellow-500 text-white px-3 py-1 rounded" onClick={() => onEdit(student)}>
                      Edit
                    </button>

                    <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => handleDelete(student.student_id)}>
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