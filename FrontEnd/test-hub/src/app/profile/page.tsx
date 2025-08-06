"use client";
const mockProfile = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  email: "jon.doe@example.com",
  phoneNumber: "+994515747288",
  avatarUrl: "https://randomuser.me/api/portraits/men/1.jpg",
  bio: "Frontend developer passionate about React and TypeScript.",
  location: "San Francisco, CA",
  joined: "2022-01-15",
  gender: "Male",
  birthdate: new Date(2004, 11, 1, 0, 0, 0, 0),
  university: {
    name: "Stanford University",
    location: "Stanford, CA",
    degree: "Bachelor of Science",
    major: "Computer Science",
    graduationYear: 2024,
  },
};
export default function Page() {
  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <form className="space-y-6">
        <div className="flex items-center space-x-4">
          <img
            src={mockProfile.avatarUrl}
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <label className="block text-sm font-medium">First Name</label>
            <input
              type="text"
              defaultValue={mockProfile.firstName}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Last Name</label>
            <input
              type="text"
              defaultValue={mockProfile.lastName}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            defaultValue={mockProfile.email}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone Number</label>
          <input
            type="tel"
            defaultValue={mockProfile.phoneNumber}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Bio</label>
          <textarea
            defaultValue={mockProfile.bio}
            className="border rounded px-2 py-1 w-full"
            rows={3}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Location</label>
          <input
            type="text"
            defaultValue={mockProfile.location}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Birthdate</label>
          <input
            type="date"
            defaultValue={mockProfile.birthdate.toISOString().slice(0, 10)}
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Gender</label>
          <select
            defaultValue={mockProfile.gender}
            className="border rounded px-2 py-1 w-full"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="border-t pt-4">
          <h3 className="font-semibold mb-2">University</h3>
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              defaultValue={mockProfile.university.name}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Location</label>
            <input
              type="text"
              defaultValue={mockProfile.university.location}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Degree</label>
            <input
              type="text"
              defaultValue={mockProfile.university.degree}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Major</label>
            <input
              type="text"
              defaultValue={mockProfile.university.major}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Graduation Year</label>
            <input
              type="number"
              defaultValue={mockProfile.university.graduationYear}
              className="border rounded px-2 py-1 w-full"
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
