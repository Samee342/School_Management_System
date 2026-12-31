import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  Users,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  School,
  CheckCircle2,
  BriefcaseBusiness,
  Hash,
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    schoolCode: "",
    fullName: "",
    studentId: "",
    employeeId: "",
    email: "",
    phone: "",
    className: "",
    subject: "",
    relationship: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const {
      schoolCode,
      fullName,
      studentId,
      employeeId,
      email,
      phone,
      className,
      subject,
      relationship,
      username,
      password,
      confirmPassword,
    } = formData;

    // Common validation
    if (
      !schoolCode.trim() ||
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !username.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Role-specific validation
    if (role === "student" && (!studentId.trim() || !className.trim())) {
      setError("Please enter your Student ID and Class.");
      return;
    }

    if (role === "teacher" && (!employeeId.trim() || !subject.trim())) {
      setError("Please enter your Employee ID and Subject.");
      return;
    }

    if (role === "parent" && (!studentId.trim() || !relationship)) {
      setError("Please enter your child's Student ID and relationship.");
      return;
    }

    // Get existing registered accounts
    let registeredUsers = [];

    try {
      registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]",
      );

      if (!Array.isArray(registeredUsers)) {
        registeredUsers = [];
      }
    } catch {
      setError("Unable to read registered accounts. Please try again.");
      return;
    }

    // Check duplicate username and email
    const duplicate = registeredUsers.some(
      (user) =>
        user.username?.toLowerCase() === username.trim().toLowerCase() ||
        user.email?.toLowerCase() === email.trim().toLowerCase(),
    );

    if (duplicate) {
      setError("Username or email is already registered.");
      return;
    }

    // Create new account
    const newUser = {
      id: Date.now(),
      role,
      schoolCode: schoolCode.trim().toUpperCase(),
      name: fullName.trim(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      username: username.trim(),
      password,
      ...(role === "student" && {
        studentId: studentId.trim(),
        className: className.trim(),
      }),
      ...(role === "teacher" && {
        employeeId: employeeId.trim(),
        subject: subject.trim(),
      }),
      ...(role === "parent" && {
        studentId: studentId.trim(),
        relationship,
      }),
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        "registeredUsers",
        JSON.stringify([...registeredUsers, newUser]),
      );

      setSuccess("Your account has been created successfully!");

      setTimeout(() => {
        navigate("/login", {
          replace: true,
          state: {
            registered: true,
            username: newUser.username,
          },
        });
      }, 1000);
    } catch {
      setError("Unable to save your account. Please try again.");
    }
  };

  const roles = [
    {
      id: "student",
      title: "Student",
      description: "Access your academics",
      icon: GraduationCap,
    },
    {
      id: "teacher",
      title: "Teacher",
      description: "Manage your classes",
      icon: BookOpen,
    },
    {
      id: "parent",
      title: "Parent",
      description: "Track your child",
      icon: Users,
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  const renderInput = (name, label, placeholder, Icon, type = "text") => (
    <div>
      <label className={labelClass}>{label}</label>

      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={inputClass}
          autoComplete="off"
          required
        />
      </div>
    </div>
  );

  const renderPassword = (
    name,
    label,
    placeholder,
    visible,
    toggleVisibility,
  ) => (
    <div>
      <label className={labelClass}>{label}</label>

      <div className="relative">
        <LockKeyhole
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type={visible ? "text" : "password"}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={inputClass}
          autoComplete="new-password"
          required
        />

        <button
          type="button"
          onClick={toggleVisibility}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-500"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fffaf5] px-4 py-10 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-orange-100/50 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#f36b21] p-12 text-white lg:flex">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-orange-600">
                <BookOpen size={27} />
              </div>

              <span className="text-xl font-bold tracking-wide">
                Smart School
              </span>
            </div>

            <div className="mt-24">
              <p className="text-sm font-semibold uppercase tracking-[3px] text-orange-100">
                Join Our Platform
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight">
                One Platform.
                <br />
                Every School
                <br />
                Connection.
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-orange-50">
                Connect with your school through a smarter digital experience.
                Stay updated with academics, attendance, examinations,
                assignments and school activities.
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-5">
            {[
              "Stay connected with your school",
              "Access information anytime",
              "Manage academic activities easily",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={19} className="text-orange-100" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}

            <p className="pt-8 text-xs tracking-wide text-orange-100">
              BUILDING KNOWLEDGE. SHAPING FUTURES.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="px-5 py-9 sm:px-10 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-md">
            {/* Mobile Brand */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <BookOpen size={24} />
              </div>

              <span className="text-xl font-bold text-slate-800">
                Smart School
              </span>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                Create Account
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                Join Our School
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Register your account to access your school portal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role Selection */}
              <div>
                <label className={labelClass}>Register As</label>

                <div className="grid grid-cols-3 gap-2">
                  {roles.map((item) => {
                    const RoleIcon = item.icon;
                    const selected = role === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleRoleChange(item.id)}
                        className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition ${
                          selected
                            ? "border-orange-500 bg-orange-50 text-orange-600 ring-2 ring-orange-100"
                            : "border-slate-200 bg-white text-slate-500 hover:border-orange-200 hover:bg-orange-50/50"
                        }`}
                      >
                        <RoleIcon size={23} />

                        <span className="text-xs font-bold">{item.title}</span>

                        {selected && <CheckCircle2 size={14} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* School Information */}
              <div className="border-b border-slate-100 pb-5">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-orange-600">
                  School Information
                </p>

                {renderInput(
                  "schoolCode",
                  "School Code",
                  "Enter your school code",
                  School,
                )}
              </div>

              {/* Personal Information */}
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  Personal Information
                </p>

                {renderInput(
                  "fullName",
                  role === "parent" ? "Parent / Guardian Name" : "Full Name",
                  "Enter your full name",
                  UserRound,
                )}

                {renderInput(
                  "email",
                  "Email Address",
                  "example@email.com",
                  Mail,
                  "email",
                )}

                {renderInput(
                  "phone",
                  "Contact Number",
                  "98XXXXXXXX",
                  Phone,
                  "tel",
                )}

                {/* Student Fields */}
                {role === "student" && (
                  <div className="space-y-4">
                    {renderInput(
                      "studentId",
                      "Student ID",
                      "Enter your student ID",
                      Hash,
                    )}

                    {renderInput(
                      "className",
                      "Class / Grade",
                      "e.g. Grade 10 - Section A",
                      GraduationCap,
                    )}
                  </div>
                )}

                {/* Teacher Fields */}
                {role === "teacher" && (
                  <div className="space-y-4">
                    {renderInput(
                      "employeeId",
                      "Employee ID",
                      "Enter your employee ID",
                      Hash,
                    )}

                    {renderInput(
                      "subject",
                      "Subject / Department",
                      "e.g. Mathematics",
                      BriefcaseBusiness,
                    )}
                  </div>
                )}

                {/* Parent Fields */}
                {role === "parent" && (
                  <div className="space-y-4">
                    {renderInput(
                      "studentId",
                      "Child's Student ID",
                      "Enter your child's student ID",
                      Hash,
                    )}

                    <div>
                      <label className={labelClass}>
                        Relationship With Student
                      </label>

                      <select
                        name="relationship"
                        value={formData.relationship}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                        required
                      >
                        <option value="">Select relationship</option>
                        <option value="Father">Father</option>
                        <option value="Mother">Mother</option>
                        <option value="Guardian">Guardian</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Account Information */}
              <div className="space-y-4 border-t border-slate-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  Account Information
                </p>

                {renderInput(
                  "username",
                  "Username",
                  "Choose a username",
                  UserRound,
                )}

                {renderPassword(
                  "password",
                  "Password",
                  "Create a password",
                  showPassword,
                  () => setShowPassword(!showPassword),
                )}

                {renderPassword(
                  "confirmPassword",
                  "Confirm Password",
                  "Enter password again",
                  showConfirmPassword,
                  () => setShowConfirmPassword(!showConfirmPassword),
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {success}
                </div>
              )}

              {/* Register Button */}
              <button
                type="submit"
                disabled={!!success}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#f36b21] py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-200 disabled:cursor-not-allowed disabled:opacity-70"
              >
                Create Account
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-orange-600 hover:text-orange-700"
              >
                Sign In
              </Link>
            </div>

            <p className="mt-8 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} Smart School Management System. All
              rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
