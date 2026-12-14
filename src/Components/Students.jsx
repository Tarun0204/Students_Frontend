import { useState } from "react";
import Form from "./Form";
import Table from "./Table";

const Students = () => {
  const [refresh, setRefresh] = useState(false);
 const [selectedStudent, setSelectedStudent] = useState(null);
 
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Student Management System</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/3">
          <Form onRefresh={() => {setRefresh(!refresh); setSelectedStudent(null);}} selectedStudent={selectedStudent} />
        </div>

        <div className="w-full lg:w-2/3">
          <Table refresh={refresh} onEdit={setSelectedStudent} />
        </div>
      </div>
    </div>
  );
};

export default Students;
