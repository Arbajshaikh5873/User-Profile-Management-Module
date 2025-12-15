import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import useProfile from "../hooks/useProfile";
import React, { useState, useEffect } from "react";
import { User, Edit2, Upload, X, Mail, Phone, MapPin, Save, ArrowLeft } from "lucide-react";

// Validation Schema
const ProfileSchema = Yup.object({
          name: Yup.string().required("Name is required"),
          email: Yup.string().email("Invalid email").required("Email is required"),
          phone: Yup.string().required("Phone is required"),
          address: Yup.string().required("Address is required"),
});

const emptyUser = {
          name: "",
          email: "",
          phone: "",
          address: "",
          image: null,
          imagePreview: "",
};

// AddEditPage Component
const AddEditPage = ({ onBack }) => {
          const { users, saveUser, editingUserId, setEditingUserId } = useProfile();
          const userToEdit = users.find((u) => u.id === editingUserId);

          const [imagePreview, setImagePreview] = React.useState("");

          React.useEffect(() => {
                    setImagePreview(userToEdit?.imagePreview || "");
          }, [userToEdit]);

          return (
                    <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">
                              <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                                  {editingUserId ? "Edit Profile" : "Create New Profile"}
                                        </h2>
                                        <button
                                                  onClick={onBack}
                                                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                                        >
                                                  <ArrowLeft size={20} />
                                                  <span>Back</span>
                                        </button>
                              </div>

                              <Formik
                                        initialValues={userToEdit || emptyUser}
                                        validationSchema={ProfileSchema}
                                        enableReinitialize
                                        onSubmit={(values, { resetForm }) => {
                                                  saveUser({
                                                            ...values,
                                                            id: userToEdit?.id,
                                                            imagePreview,
                                                  });
                                                  setEditingUserId(null);
                                                  setImagePreview("");
                                                  resetForm();
                                                  onBack();
                                        }}
                              >
                                        {({ setFieldValue, errors, touched, handleSubmit }) => (
                                                  <div className="space-y-6">
                                                            {/* Profile Image Upload */}
                                                            <div className="flex justify-center mb-8">
                                                                      <div className="relative group">
                                                                                {imagePreview ? (
                                                                                          <img
                                                                                                    src={imagePreview}
                                                                                                    className="w-32 h-32 rounded-full object-cover border-4 border-blue-200 shadow-lg"
                                                                                                    alt="Preview"
                                                                                          />
                                                                                ) : (
                                                                                          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-4 border-blue-200 shadow-lg">
                                                                                                    <User size={48} className="text-blue-600" />
                                                                                          </div>
                                                                                )}
                                                                                <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition-all shadow-lg hover:scale-110">
                                                                                          <Upload size={18} />
                                                                                          <input
                                                                                                    type="file"
                                                                                                    hidden
                                                                                                    accept="image/*"
                                                                                                    onChange={(e) => {
                                                                                                              const file = e.target.files[0];
                                                                                                              if (file) {
                                                                                                                        setFieldValue("image", file);
                                                                                                                        const preview = URL.createObjectURL(file);
                                                                                                                        setImagePreview(preview);
                                                                                                              }
                                                                                                    }}
                                                                                          />
                                                                                </label>
                                                                                {imagePreview && (
                                                                                          <button
                                                                                                    type="button"
                                                                                                    onClick={() => {
                                                                                                              setImagePreview("");
                                                                                                              setFieldValue("image", null);
                                                                                                    }}
                                                                                                    className="absolute top-0 right-0 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all shadow-lg hover:scale-110"
                                                                                          >
                                                                                                    <X size={14} />
                                                                                          </button>
                                                                                )}
                                                                      </div>
                                                            </div>

                                                            {/* Form Fields */}
                                                            <div className="space-y-4">
                                                                      <div>
                                                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                                                          Full Name
                                                                                </label>
                                                                                <Field
                                                                                          name="name"
                                                                                          placeholder="Enter your full name"
                                                                                          className={`w-full px-4 py-3 rounded-lg border-2 ${errors.name && touched.name
                                                                                                              ? "border-red-500"
                                                                                                              : "border-gray-200"
                                                                                                    } focus:border-blue-500 focus:outline-none transition-colors`}
                                                                                />
                                                                                <ErrorMessage
                                                                                          name="name"
                                                                                          component="div"
                                                                                          className="text-red-500 text-sm mt-1"
                                                                                />
                                                                      </div>

                                                                      <div>
                                                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                                                          Email Address
                                                                                </label>
                                                                                <Field
                                                                                          name="email"
                                                                                          type="email"
                                                                                          placeholder="Enter your email"
                                                                                          className={`w-full px-4 py-3 rounded-lg border-2 ${errors.email && touched.email
                                                                                                              ? "border-red-500"
                                                                                                              : "border-gray-200"
                                                                                                    } focus:border-blue-500 focus:outline-none transition-colors`}
                                                                                />
                                                                                <ErrorMessage
                                                                                          name="email"
                                                                                          component="div"
                                                                                          className="text-red-500 text-sm mt-1"
                                                                                />
                                                                      </div>

                                                                      <div>
                                                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                                                          Phone Number
                                                                                </label>
                                                                                <Field
                                                                                          name="phone"
                                                                                          placeholder="Enter your phone number"
                                                                                          className={`w-full px-4 py-3 rounded-lg border-2 ${errors.phone && touched.phone
                                                                                                              ? "border-red-500"
                                                                                                              : "border-gray-200"
                                                                                                    } focus:border-blue-500 focus:outline-none transition-colors`}
                                                                                />
                                                                                <ErrorMessage
                                                                                          name="phone"
                                                                                          component="div"
                                                                                          className="text-red-500 text-sm mt-1"
                                                                                />
                                                                      </div>

                                                                      <div>
                                                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                                                          Address
                                                                                </label>
                                                                                <Field
                                                                                          as="textarea"
                                                                                          name="address"
                                                                                          placeholder="Enter your address"
                                                                                          rows="3"
                                                                                          className={`w-full px-4 py-3 rounded-lg border-2 ${errors.address && touched.address
                                                                                                              ? "border-red-500"
                                                                                                              : "border-gray-200"
                                                                                                    } focus:border-blue-500 focus:outline-none transition-colors resize-none`}
                                                                                />
                                                                                <ErrorMessage
                                                                                          name="address"
                                                                                          component="div"
                                                                                          className="text-red-500 text-sm mt-1"
                                                                                />
                                                                      </div>
                                                            </div>

                                                            {/* Submit Button */}
                                                            <button
                                                                      type="button"
                                                                      onClick={handleSubmit}
                                                                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                                            >
                                                                      <Save size={20} />
                                                                      {editingUserId ? "Update Profile" : "Save Profile"}
                                                            </button>
                                                  </div>
                                        )}
                              </Formik>
                    </div>
          );
};


export default AddEditPage;