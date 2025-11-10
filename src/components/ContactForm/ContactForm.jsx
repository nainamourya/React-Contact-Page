import Button from "../Button/Button";
import { MdMessage, MdCall, MdOutlineMailOutline } from "react-icons/md";
import { useState } from "react";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();

    // Save the submitted data
    setSubmittedData({
      name,
      email,
      text,
    });

    // Clear the form after submission
    setName("");
    setEmail("");
    setText("");
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-6 gap-10">
      {/* LEFT SIDE - Image */}

      {/* RIGHT SIDE - Contact Form */}
      <div className="w-full md:w-1/2">
        <div className="border border-black p-6 rounded-xl shadow-md bg-white">
          {/* Top Buttons */}
          <div className="flex items-center gap-4 mt-2">
            <Button
              text="Via Support Message"
              icon={<MdMessage className="w-6 h-6" />}
              className="bg-black text-white"
            />
            <Button
              text="Via Call"
              icon={<MdCall className="w-6 h-6" />}
              className="bg-black text-white"
            />
          </div>

          <Button
            text="Via Email"
            icon={<MdOutlineMailOutline className="w-6 h-6" />}
            className="bg-white text-black border-2 border-black hover:bg-gray-200 w-full mt-4"
          />

          {/* ✅ Form Section */}
          <form
            onSubmit={onSubmit}
            className="flex flex-col items-center gap-3 w-full mt-4"
          >
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-400 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-400 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-black"
            />
            <textarea
              placeholder="Your message"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="border border-gray-400 rounded-lg p-2 w-full h-24 resize-none focus:outline-none focus:ring-2 focus:ring-black"
            ></textarea>

            <button
              type="submit"
              className="bg-black text-white rounded-lg py-2 px-6 mt-4 hover:bg-gray-800 transition-all duration-200"
            >
              Submit
            </button>
          </form>
        </div>

        {/* ✅ Submitted Info Below Form */}
        <div className="mt-6 border border-gray-200 rounded-xl shadow-sm bg-gray-50 p-5">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Submitted Information
          </h2>

          {submittedData ? (
            <div className="text-lg text-gray-700 space-y-2">
              <p>
                <strong>Name:</strong> {submittedData.name}
              </p>
              <p>
                <strong>Email:</strong> {submittedData.email}
              </p>
              <p>
                <strong>Message:</strong> {submittedData.text}
              </p>
            </div>
          ) : (
            <p className="text-gray-500 italic">
              Fill the form and click Submit to see your details here.
            </p>
          )}
        </div>
      </div>
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
          src="/images/contact-person.jpg"
          alt="Contact Person"
          className=" w-full max-w-md object-cover"
        />
      </div>
    </section>
  );
};

export default ContactForm;
