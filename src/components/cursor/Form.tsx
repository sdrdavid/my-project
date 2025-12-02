export default function ContactPage() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <form className="bg-white shadow-xl p-6 rounded-xl w-full max-w-sm space-y-4">
          <h2 className="text-xl font-semibold">Contact Form</h2>
  
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 border rounded focus:outline-none bg-gray-50"
          />
  
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded focus:outline-none bg-gray-50"
          />
  
          <textarea
            rows={3}
            placeholder="Message"
            className="w-full p-2 border rounded focus:outline-none bg-gray-50"
          />
  
          <button
            className="w-full bg-orange-500 text-white py-2 rounded"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    );
  }
  