import Form from "./Form";
import Table from "./Table";

const Students = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Student Management System</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/3">
          <Form />
        </div>

        <div className="w-full lg:w-2/3">
          <Table />
        </div>
      </div>
    </div>
  );
};

export default Students;
