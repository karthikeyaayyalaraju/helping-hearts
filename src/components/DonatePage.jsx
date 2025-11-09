import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Check, X, Edit2, Upload, Image as ImageIcon } from "lucide-react";

export default function DonatePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
    message: "",
  });
  const [proofFile, setProofFile] = useState(null);
  const [proofPreview, setProofPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // ✅ Validation Logic
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.length < 3) return "Name must be at least 3 characters";
        if (!/^[a-zA-Z\\s]+$/.test(value)) return "Only letters allowed";
        return "";
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
.test(value))
          return "Invalid email format (e.g., name@example.com)";
        return "";
      case "phone":
        if (!value.trim()) return "Phone number is required";
        if (!/^[6-9]\d{9}$/
.test(value.replace(/\\s/g, "")))
          return "Enter a valid 10-digit Indian mobile number";
        return "";
      case "amount":
        if (!value.trim()) return "Donation amount is required";
        if (isNaN(value) || parseFloat(value) <= 0)
          return "Enter a valid positive amount";
        return "";
      case "message":
        if (value.length > 500)
          return "Message must be less than 500 characters";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Live validation
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/png"];
      if (!validTypes.includes(file.type)) {
        alert("Only JPG or PNG images are allowed.");
        e.target.value = "";
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("File size should be below 5MB");
        return;
      }
      setProofFile(file);
      setProofPreview(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, proofFile: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (!proofFile) newErrors.proofFile = "Payment proof is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getInputStyle = (field) => {
    const base =
      "w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none";
    if (!touched[field])
      return `${base} border-gray-300 focus:border-rose-500`;
    if (errors[field])
      return `${base} border-red-500 bg-red-50 focus:border-red-600`;
    return `${base} border-green-500 bg-green-50 focus:border-green-600`;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    let proofUrl = null;

    const fileName = `${Date.now()}_${proofFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from("donation_proofs")
      .upload(fileName, proofFile);

    if (uploadError) {
      alert("Error uploading image. Please try again.");
      setIsSubmitting(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("donation_proofs")
      .getPublicUrl(fileName);
    proofUrl = publicUrlData.publicUrl;

    const { error: insertError } = await supabase.from("Donation_data").insert([
      { ...formData, proof_url: proofUrl },
    ]);

    if (insertError) {
      alert("Something went wrong. Please try again!");
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowPreview(false);
      setFormData({ name: "", email: "", phone: "", amount: "", message: "" });
      setProofFile(null);
      setProofPreview(null);
      setTouched({});
      setErrors({});
    }, 3000);
  };

  const handlePreview = () => {
    if (validateForm()) setShowPreview(true);
  };

  // ✅ Success message
  if (submitSuccess)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">
          <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-4">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Thank You for Your Kindness!
          </h2>
          <p className="text-gray-600">
            Your donation has been recorded successfully.
          </p>
        </div>
      </div>
    );

  // ✅ Preview screen
  if (showPreview)
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Review Your Details
          </h2>
          <div className="space-y-5 mb-8">
            {Object.entries(formData).map(([key, value]) => (
              <div key={key} className="border-l-4 border-rose-500 pl-4">
                <div className="text-sm text-gray-600 capitalize mb-1">{key}</div>
                <div
                  className={`text-lg font-semibold ${
                    key === "amount" ? "text-rose-600" : "text-gray-900"
                  }`}
                >
                  {key === "amount" ? `₹${value}` : value || "—"}
                </div>
              </div>
            ))}
            {proofFile && (
              <div className="border-l-4 border-rose-500 pl-4">
                <div className="text-sm text-gray-600 mb-1">Payment Proof</div>
                <button
                  onClick={() => window.open(proofPreview, "_blank")}
                  className="flex items-center gap-2 text-rose-600 underline text-sm hover:text-rose-800"
                >
                  <ImageIcon className="w-4 h-4" />
                  {proofFile.name} (Click to View)
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowPreview(false)}
              className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition-all"
            >
              <Edit2 className="w-5 h-5 inline-block mr-1" />
              Edit Details
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Confirm & Submit"}
            </button>
          </div>
        </div>
      </div>
    );

  // ✅ Main Donation Form
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
          Make a Difference Today
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-rose-600">
              Payment Methods
            </h2>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-6">
              <p className="font-semibold text-gray-800 mb-2">UPI Payment</p>
              <div className="bg-white border-2 border-pink-200 p-4 rounded-xl flex items-center justify-center">
                <div className="w-40 h-40 bg-gray-200 rounded-xl flex items-center justify-center">
                  <span className="text-gray-500 text-sm">QR Code</span>
                </div>
              </div>
              <p className="text-center text-gray-500 text-sm mt-2">
                Scan this QR to donate via any UPI app
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200">
              <p className="font-semibold text-gray-800 mb-2">Bank Transfer</p>
              <div className="text-gray-700 space-y-1 text-sm">
                <p>
                  Account Name: <b>HELPING HEARTS FOUNDATION</b>
                </p>
                <p>
                  Account No: <b>50200062824886</b>
                </p>
                <p>
                  IFSC: <b>HDFC0001626</b>
                </p>
                <p>Bank Name: HDFC BANK</p>
                <p>Branch: MOTINAGAR</p>
                <p>Account Type: Current Account</p>
              </div>
            </div>

            {/* Note */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded-lg mt-4 text-sm">
              <strong>Note:</strong> After completing your payment, please upload
              the payment screenshot in the form below or directly share it via
              the floating WhatsApp icon.
            </div>
          </div>

          {/* Right Side Form */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-rose-600">
              Donation Details
            </h2>
            <div className="space-y-4">
              {["name", "email", "phone", "amount", "message"].map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                    {field === "amount" ? "Donation Amount (₹)" : field}
                    {field !== "message" && (
                      <span className="text-red-500"> *</span>
                    )}
                  </label>
                  {field === "message" ? (
                    <textarea
                      rows="3"
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      className={getInputStyle(field)}
                      placeholder="Your message (optional)"
                    ></textarea>
                  ) : (
                    <input
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      className={getInputStyle(field)}
                      placeholder={`Enter your ${field}`}
                    />
                  )}

                  {/* Live error/success message */}
                  {touched[field] && (
                    <p
                      className={`text-sm mt-1 flex items-center gap-1 ${
                        errors[field]
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {errors[field] ? (
                        <>
                          <X className="w-4 h-4" /> {errors[field]}
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" /> Looks good
                        </>
                      )}
                    </p>
                  )}
                </div>
              ))}

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload Payment Proof <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  onChange={handleFileChange}
                  required
                  className="w-full px-4 py-2 border-2 border-dashed rounded-lg cursor-pointer border-gray-300 hover:border-rose-500 transition-all"
                  placeholder="Only JPG or PNG format allowed"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Accepted formats: JPG, PNG only (max 5MB)
                </p>
                {errors.proofFile && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <X className="w-4 h-4" /> {errors.proofFile}
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={handlePreview}
              className="mt-6 w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-transform hover:scale-105"
            >
              Preview Donation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
