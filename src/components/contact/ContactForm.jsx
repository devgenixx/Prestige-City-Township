import React, { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import emailjs from "@emailjs/browser";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export const ContactForm = ({ contactmodal, setContactModal }) => {
  useEffect(() => {
    console.log("🔄 ContactForm Rendered. contactmodal:", contactmodal);
  }, [contactmodal]); // Logs when isOpen changes

  const formRef = useRef();
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [alertSuccess, setAlertSuccess] = useState(false);

  // Email.js Service Credentials (Replace with your own)
  const SERVICE_ID = "service_79mqv0c";
  const TEMPLATE_ID = "template_m7oq1xb";
  const PUBLIC_KEY = "YEw6NOMx3VqDrzN93";

  const validateForm = () => {
    if (!name || !number) {
      setAlert("Please fill in all required fields.");
      setAlertSuccess(false);
      return false;
    }

    const nameRegex = /^[A-Za-z ]+$/;
    if (!nameRegex.test(name)) {
      setAlert("Invalid name. Only alphabets and spaces are allowed.");
      setAlertSuccess(false);
      return false;
    }

    if (number.length < 10 || number.length > 15) {
      setAlert("Invalid phone number.");
      setAlertSuccess(false);
      return false;
    }

    return true;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setAlert("Submitting...");
    setAlertSuccess(false);

    const formData = {
      lead_name: name,
      lead_no: number,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(() => {
        setAlert("Your information has been sent successfully!");
        setAlertSuccess(true);
        setName("");
        setNumber("");
      })
      .catch((error) => {
        console.error("Email.js error:", error);
        setAlert("Failed to send your information. Please try again.");
        setAlertSuccess(false);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div
      className={`fixed inset-0 bg-gray-900 bg-opacity-50 z-50 transition-all duration-300 ${
        contactmodal ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      } flex justify-center items-center`}
    >
      <div className="relative bg-neutral-100  mx-4 md:mx-0 rounded-lg shadow-lg p-6 w-full max-w-md">
        {/* Close Modal Button */}
        <button
          className="absolute top-6 right-6 text-neutral-700 md:text-gray-400 hover:text-gray-800"
          onClick={() => setContactModal(false)}
        >
          <FontAwesomeIcon icon={faCircleXmark} className="text-2xl" />
        </button>

        <h2 className="text-2xl font-semibold text-center mb-1">CONTACT US</h2>
        <p className="text-base font-medium text-center text-gray-500 mb-6">Fill the form for more details.</p>

        <form ref={formRef} onSubmit={sendEmail} className="space-y-3 mx-2 md:mx-1">
          <div>
            <input
              type="text"
              name="lead_name"
              className="w-full text-base md:text-lg font-medium p-3 border border-neutral-300 rounded-md focus:ring focus:ring-blue-300"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <PhoneInput
              className="w-full text-base md:text-lg font-medium p-3 border border-neutral-300 rounded-md focus:ring bg-white focus:ring-blue-300"
              placeholder="Contact Number"
              defaultCountry="IN"
              name="lead_no"
              value={number}
              onChange={setNumber}
              required
            />
          </div>

          <button
            type="submit"
            className={`w-full py-2 text-neutral-800 hover:text-white rounded-md transition-all text-lg font-semibold !mt-6 ${
              loading ? "bg-gray-500" : "bg-Brigadeyellow hover:bg-neutral-800"
            }`}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          {alert && <p className={`text-center text-sm font-semibold mt-4 ${alertSuccess ? "text-green-600" : "text-red-600"}`}>{alert}</p>}
        </form>
      </div>
    </div>
  );
};
