"use client";

export default function hebrew() {
  function take(event) {
    console.log(event.target.value);
  }
  function handleSubmit() {
    const inputs = document.querySelectorAll("input");
    const username = inputs[0].value.trim();
    const password = inputs[1].value.trim();
    if (username && password) {
      alert("Successful login");
    } else {
      alert("Please fill in both username and password");
      return;
    }
    console.log("Form submitted");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <input
          onChange={take}
          type="text"
          placeholder="Username"
          className="border border-gray-300 rounded px-3 py-2 mb-4 w-full focus:ring-blue-400"
          required
        />
        <input
          onChange={take}
          type="password"
          placeholder="Password"
          className="border border-gray-300 rounded px-3 py-2 mb-6 w-full focus:ring-blue-400"
          required
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
