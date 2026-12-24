import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  LockKeyhole,
  Trash2,
  Eye,
  EyeOff,
  Save,
  AlertTriangle,
  X,
  Loader2,
} from "lucide-react";

import {
  changePassword,
  updateUsernameOrEmail,
  deleteAccount,
} from "../../api/settings";

import { useAuth } from "../../context/Authcontext";

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [accountData, setAccountData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [passwordData, setPasswordData] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [accountLoading, setAccountLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [accountMessage, setAccountMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");

  const handleAccountChange = (e) => {
    setAccountData({
      ...accountData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAccountSubmit = async (e) => {
    e.preventDefault();

    setAccountLoading(true);
    setAccountMessage("");
    setError("");

    try {
      await updateUsernameOrEmail(accountData);
      setAccountMessage("Account information updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update account information.",
      );
    } finally {
      setAccountLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    setPasswordMessage("");
    setError("");

    if (passwordData.password !== passwordData.password_confirmation) {
      setError("New password and confirmation do not match.");
      return;
    }

    setPasswordLoading(true);

    try {
      await changePassword(passwordData);

      setPasswordMessage("Password changed successfully.");

      setPasswordData({
        current_password: "",
        password: "",
        password_confirmation: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteLoading(true);
    setError("");

    try {
      await deleteAccount();
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete account. Please try again.",
      );

      setShowDeleteModal(false);
    } finally {
      setDeleteLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-sm border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#087fe5]";

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  const sectionClass =
    "mb-4 rounded-sm border border-slate-200 bg-white p-4 md:p-5";

  return (
    <div className="min-h-screen bg-[#f7f9fc] p-3 md:p-5">
      <div className="mx-auto max-w-5xl">
        {/* PAGE HEADER */}
        <div className="mb-5">
          <h1 className="text-xl font-semibold text-[#061426]">Settings</h1>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-sm border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* ACCOUNT INFORMATION */}
        <section className={sectionClass}>
          <div className="mb-4 flex items-center gap-2.5">
            <div className="rounded-sm bg-blue-50 p-2 text-[#087fe5]">
              <UserRound size={19} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#061426]">
                Account Information
              </h2>
              <p className="text-xs text-slate-500">
                Update your name and email address.
              </p>
            </div>
          </div>

          {accountMessage && (
            <p className="mb-3 rounded-sm bg-green-50 p-2.5 text-sm text-green-700">
              {accountMessage}
            </p>
          )}

          <form onSubmit={handleAccountSubmit}>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className={labelClass}>Username / Name</label>
                <input
                  type="text"
                  name="name"
                  value={accountData.name}
                  onChange={handleAccountChange}
                  className={inputClass}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={accountData.email}
                  onChange={handleAccountChange}
                  className={inputClass}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={accountLoading}
                className="flex items-center gap-2 rounded-sm bg-[#087fe5] px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {accountLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                {accountLoading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </section>

        {/* PASSWORD AND SECURITY */}
        <section className={sectionClass}>
          <div className="mb-4 flex items-center gap-2.5">
            <div className="rounded-sm bg-blue-50 p-2 text-[#087fe5]">
              <LockKeyhole size={19} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#061426]">
                Password & Security
              </h2>
              <p className="text-xs text-slate-500">
                Change your account password.
              </p>
            </div>
          </div>

          {passwordMessage && (
            <p className="mb-3 rounded-sm bg-green-50 p-2.5 text-sm text-green-700">
              {passwordMessage}
            </p>
          )}

          <form onSubmit={handlePasswordSubmit}>
            <div className="space-y-3">
              {[
                {
                  name: "current_password",
                  label: "Current Password",
                  placeholder: "Enter current password",
                },
                {
                  name: "password",
                  label: "New Password",
                  placeholder: "Enter new password",
                },
                {
                  name: "password_confirmation",
                  label: "Confirm New Password",
                  placeholder: "Confirm new password",
                },
              ].map((field) => (
                <div key={field.name}>
                  <label className={labelClass}>{field.label}</label>

                  <div className="relative">
                    <input
                      type={showPasswords ? "text" : "password"}
                      name={field.name}
                      value={passwordData[field.name]}
                      onChange={handlePasswordChange}
                      className={`${inputClass} pr-10`}
                      placeholder={field.placeholder}
                      required
                    />

                    <button
                      type="button"
                      onClick={() => setShowPasswords(!showPasswords)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      aria-label={
                        showPasswords ? "Hide passwords" : "Show passwords"
                      }
                    >
                      {showPasswords ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={passwordLoading}
                className="flex items-center gap-2 rounded-sm bg-[#087fe5] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
              >
                {passwordLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <LockKeyhole size={16} />
                )}
                {passwordLoading ? "Updating..." : "Change Password"}
              </button>
            </div>
          </form>
        </section>

        {/* DELETE ACCOUNT */}
        <section className="rounded-sm border border-red-200 bg-white p-4 md:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5">
              <div className="rounded-sm bg-red-50 p-2 text-red-600">
                <Trash2 size={19} />
              </div>

              <div>
                <h2 className="text-sm font-semibold text-red-600">
                  Delete Account
                </h2>
                <p className="mt-0.5 max-w-xl text-xs text-slate-500">
                  Permanently delete your account. You will lose access to the
                  dashboard.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="rounded-sm bg-red-600 px-4 py-2.5 text-sm font-medium text-white"
            >
              Delete Account
            </button>
          </div>
        </section>

        {/* DELETE CONFIRMATION MODAL */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-sm bg-white p-5 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-full bg-red-50 p-2.5 text-red-600">
                    <AlertTriangle size={21} />
                  </div>

                  <h2 className="text-base font-semibold text-[#061426]">
                    Delete Account?
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleteLoading}
                  className="text-slate-400"
                  aria-label="Close confirmation"
                >
                  <X size={19} />
                </button>
              </div>

              <p className="mb-5 text-sm leading-5 text-slate-600">
                Are you sure you want to permanently delete your account? This
                action cannot be undone. You will lose access to your account.
              </p>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleteLoading}
                  className="rounded-sm border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  disabled={deleteLoading}
                  className="flex items-center gap-2 rounded-sm bg-red-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
                >
                  {deleteLoading && (
                    <Loader2 size={15} className="animate-spin" />
                  )}
                  {deleteLoading ? "Deleting..." : "Yes, Delete My Account"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
