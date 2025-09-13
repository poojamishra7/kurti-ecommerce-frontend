import { useState } from "react";
import axios from "axios";

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = async () => {
    try {
      const res = await axios.post("/api/newsletter/subscribe", { email });
      setMessage(res.data.msg);
      setEmail("");
    } catch (err: any) {
      setMessage(err.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <div className="rounded-xl shadow-md">
      <p className="text-gray-300 text-sm lg:text-base mb-4">Get the latest offers & updates</p>
      <div className="flex">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 text-black px-4 py-2 border rounded-l-xl focus:outline-none"
        />
        <button
          onClick={handleSubscribe}
          className="px-4 py-2 bg-[#A83C56] text-white font-semibold rounded-r-xl hover:bg-[#8d334a]"
        >
          Subscribe
        </button>
      </div>
      {message && <p className="mt-3 text-sm text-green-600">{message}</p>}
    </div>
  );
};

export default NewsletterForm;
