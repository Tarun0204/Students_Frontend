import { useState, useEffect } from 'react';
import axios from 'axios';
import BASE_URL from './api';

const Form = ({ onRefresh, selectedStudent }) => {
  const [formData, setFormData] = useState({
    student_name: '',
    age: '',
    gender: '',
    email: '',
    city: ''
  });

  useEffect(() => {
    if (selectedStudent) {
      setFormData({
        student_name: selectedStudent.student_name,
        age: selectedStudent.age,
        gender: selectedStudent.gender,
        email: selectedStudent.email,
        city: selectedStudent.city
      });
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedStudent) {
        await axios.put(`${BASE_URL}/students/${selectedStudent.student_id}`, formData);
        alert('Student updated successfully');
      } else {
         const response = await axios.post(`${BASE_URL}/students`, formData);
          alert('Student added successfully');
          setFormData({
            student_name: '',
            age: '',
            gender: '',
            email: '',
            city: ''
          });
          onRefresh();
      }
    } catch (error) {
      console.error('Error adding student:', error);
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-6">
        Student Registration
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit}>

        <div>
          <label className="block mb-1 font-medium">
            Student Name
          </label>
          <input
            type="text"
            placeholder="Enter student name"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            name="student_name"
            value={formData.student_name}
            onChange={handleChange}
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
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Gender
          </label>
          <select
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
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
            name="email"
            value={formData.email}
            onChange={handleChange}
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
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          {selectedStudent ? 'Update Student' : 'Add Student'}
        </button>

      </form>
    </div>
  );
};

export default Form;