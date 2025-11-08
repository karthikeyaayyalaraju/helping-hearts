import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Check, X, Edit2 } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // ✅ Validation Logic
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 3) return "Name must be at least 3 characters";
        if (!/^[a-zA-Z\\s]+$/.test(value)) return "Only letters allowed";
        return "";
      case "phone":
  if (!value.trim()) return "Phone number is required";
  if (!/^[6-9]\d{9}$/.test(value)) return "Invalid phone number";
  return "";

case "email":
  if (!value.trim()) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return "Invalid email format";
  return "";

      case "message":
        if (!value.trim()) return "Message cannot be empty";
        if (value.length > 500)
          return "Message should be less than 500 characters";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePreview = () => {
    if (validateForm()) setShowPreview(true);
  };

  const handleEdit = () => {
    setShowPreview(false);
  };

  // ✅ Submit Data to Supabase
  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.from("contact_messages").insert([
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      console.log("✅ Message inserted:", data);
      setIsSubmitting(false);
      setSubmitSuccess(true);

      setTimeout(() => {
        setSubmitSuccess(false);
        setShowPreview(false);
        setFormData({ name: "", phone: "", email: "", message: "" });
        setTouched({});
        setErrors({});
      }, 3000);
    } catch (err) {
      console.error("❌ Supabase insert error:", err.message);
      alert("Something went wrong! Please try again later.");
      setIsSubmitting(false);
    }
  };

  const getInputClass = (field) => {
    const base =
      "w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all duration-300";
    if (!touched[field]) return `${base} border-gray-300 focus:border-rose-500`;
    if (errors[field])
      return `${base} border-red-500 bg-red-50 focus:border-red-600`;
    return `${base} border-green-500 bg-green-50 focus:border-green-600`;
  };

  // ✅ Success screen
  if (submitSuccess)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 text-center p-6">
        <div className="bg-white shadow-2xl rounded-3xl p-12 max-w-md">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h2>
          <p className="text-gray-700 text-lg">
            Our team will get in touch with you soon.
          </p>
        </div>
      </div>
    );

  // ✅ Preview screen
  if (showPreview)
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Review Your Details
          </h2>
          <div className="space-y-4 mb-6">
            {Object.entries(formData).map(([key, val]) => (
              <div key={key} className="border-l-4 border-rose-500 pl-4">
                <p className="text-sm text-gray-600 capitalize">{key}</p>
                <p className="text-lg text-gray-900 font-medium">{val}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleEdit}
              className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition-all flex items-center justify-center gap-2"
            >
              <Edit2 className="w-5 h-5" /> Edit
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" /> Confirm & Submit
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );

  // ✅ Main contact form page
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-12 px-4">
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-5xl font-bold text-gray-900 text-center mb-2">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-6">Home / Contact Us</p>
        <p className="text-center text-lg text-gray-700 max-w-3xl mx-auto">
          Have a question or want to reach out? We’d love to hear from you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* Left Side */}
        <div className="space-y-6">
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <Mail className="w-12 h-12 text-rose-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                <p className="text-gray-700">
                  karthikeyaayyalaraju@gmail.com
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <Phone className="w-12 h-12 text-rose-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                <p className="text-gray-700">+91 9032956238</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Send us a message
          </h2>
          <div className="space-y-4">
            {["name", "phone", "email", "message"].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                  {field === "message" ? "Comments / Query" : field}
                  <span className="text-red-500">*</span>
                </label>
                {field === "message" ? (
                  <textarea
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows="4"
                    className={getInputClass(field)}
                    placeholder="Type your message here..."
                  ></textarea>
                ) : (
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={getInputClass(field)}
                    placeholder={`Enter your ${field}`}
                  />
                )}
                {touched[field] && errors[field] && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <X className="w-4 h-4" /> {errors[field]}
                  </p>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-6">
            <button
              onClick={handlePreview}
              className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Verify & Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
