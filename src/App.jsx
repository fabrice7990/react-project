import { useState } from 'react';

function App() {
  const [showForm, setShowForm] = useState(true);
  const [name, setName] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', code: 'STU001' },
    { id: 2, name: 'Jane Smith', code: 'STU002' },
    { id: 3, name: 'Bob Johnson', code: 'STU003' },
    { id: 4, name: 'Alice Brown', code: 'STU004' }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && studentCode.trim()) {
      const newStudent = {
        id: Date.now(),
        name,
        code: studentCode
      };
      setStudents([...students, newStudent]);
      setName('');
      setStudentCode('');
      setShowForm(false);
    }
  };

  const handleBack = () => {
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center p-4">
      {showForm ? (
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 max-w-md w-full border border-white/20">
          <h1 className="text-3xl font-bold text-white text-center mb-8 drop-shadow-lg">
            Welcome to Class
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white/90 font-medium mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <label className="block text-white/90 font-medium mb-2">Student Code</label>
              <input
                type="text"
                value={studentCode}
                onChange={(e) => setStudentCode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
                placeholder="Enter student code"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Next Page
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 max-w-4xl w-full border border-white/20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white drop-shadow-lg">Students List</h2>
            <button
              onClick={handleBack}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Back
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead>
                <tr className="bg-white/10">
                  <th className="px-6 py-4 text-left font-semibold rounded-tl-xl">ID</th>
                  <th className="px-6 py-4 text-left font-semibold">Name</th>
                  <th className="px-6 py-4 text-left font-semibold rounded-tr-xl">Student Code</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-white/10 transition-colors border-b border-white/10">
                    <td className="px-6 py-4 font-medium">{student.id}</td>
                    <td className="px-6 py-4">{student.name}</td>
                    <td className="px-6 py-4">{student.code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
