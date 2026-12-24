import { useEffect, useState } from "react";
import {
  Search,
  UserCheck,
  UserX,
  UserPlus,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  X,
} from "lucide-react";

import {
  getUsers,
  createadmin,
  promoteUserToAdmin,
  demoteAdmin,
  suspendUser,
  unsuspendUser,
} from "../../api/users";

import { useAuth } from "../../context/Authcontext";

export default function AdminAccounts() {
  const { user: currentUser } = useAuth();
  const isSuperAdmin = currentUser?.role === "super_admin";

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [creating, setCreating] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const [confirmation, setConfirmation] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });

  // LOAD USERS
  const loadUsers = async (page = currentPage) => {
    try {
      setLoading(true);
      setError("");

      const response = await getUsers({ page });
      const result = response.data?.data;

      setUsers(Array.isArray(result?.data) ? result.data : []);
      setCurrentPage(result?.current_page || 1);
      setLastPage(result?.last_page || 1);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load user accounts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers(currentPage);
  }, [currentPage]);

  // HANDLE FORM INPUTS
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // RESET CREATE USER FORM
  const resetCreateForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      password_confirmation: "",
    });
  };

  // CLOSE CREATE MODAL
  const closeCreateModal = () => {
    if (creating) return;
    setShowCreateModal(false);
    resetCreateForm();
  };

  // CREATE USER
  const handleCreateUser = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.password_confirmation) {
      setError("The passwords do not match.");
      return;
    }

    try {
      setCreating(true);
      setError("");
      setMessage("");

      const { password_confirmation, ...userData } = formData;

      await createadmin(userData);

      setShowCreateModal(false);
      resetCreateForm();
      setMessage("Account created successfully.");

      if (currentPage === 1) {
        await loadUsers(1);
      } else {
        setCurrentPage(1);
      }
    } catch (err) {
      const validationErrors = err.response?.data?.errors;

      if (validationErrors) {
        setError(Object.values(validationErrors).flat().join(" "));
      } else {
        setError(
          err.response?.data?.message || "Failed to create user account.",
        );
      }
    } finally {
      setCreating(false);
    }
  };

  // OPEN CONFIRMATION DIALOG
  const handleAction = (account, action) => {
    if (account.id === currentUser?.id) return;

    const actionDetails = {
      promote: {
        title: "Change account to administrator?",
        description: `Are you sure you want to promote ${account.name} to an Admin?`,
        buttonText: "Make Admin",
        buttonClass: "bg-brand-primary hover:bg-brand-primary-dark",
      },

      demote: {
        title: "Remove administrator access?",
        description: `Are you sure you want to remove administrator access from ${account.name}?`,
        buttonText: "Demote",
        buttonClass: "bg-red-600 hover:bg-red-700",
      },

      suspend: {
        title: "Suspend account?",
        description: `Are you sure you want to suspend ${account.name}'s account?`,
        buttonText: "Suspend",
        buttonClass: "bg-red-600 hover:bg-red-700",
      },

      unsuspend: {
        title: "Reactivate account?",
        description: `Are you sure you want to reactivate ${account.name}'s account?`,
        buttonText: "Reactivate",
        buttonClass: "bg-brand-primary hover:bg-brand-primary-dark",
      },
    };

    setError("");
    setMessage("");

    setConfirmation({
      account,
      action,
      ...actionDetails[action],
    });
  };

  // EXECUTE CONFIRMED ACTION
  const confirmAction = async () => {
    if (!confirmation) return;

    const { account, action } = confirmation;

    try {
      setProcessingId(account.id);
      setError("");
      setMessage("");

      if (action === "promote") await promoteUserToAdmin(account.id);
      if (action === "demote") await demoteAdmin(account.id);
      if (action === "suspend") await suspendUser(account.id);
      if (action === "unsuspend") await unsuspendUser(account.id);

      setConfirmation(null);
      setMessage("Account updated successfully.");

      await loadUsers(currentPage);
    } catch (err) {
      setError(
        err.response?.data?.message || "The account could not be updated.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  // SEARCH AND FILTER
  const filteredUsers = users.filter((account) => {
    const searchMatch =
      account.name?.toLowerCase().includes(search.toLowerCase()) ||
      account.email?.toLowerCase().includes(search.toLowerCase());

    const roleMatch = roleFilter === "all" || account.role === roleFilter;

    return searchMatch && roleMatch;
  });

  // GET ACCOUNT STATUS
  const getStatus = (account) => {
    return account.is_active === true ||
      account.is_active === 1 ||
      account.is_active === "1"
      ? "Active"
      : "Suspended";
  };

  // FORMAT ROLE
  const roleLabel = (role) => {
    if (role === "super_admin") return "Super Admin";
    if (role === "admin") return "Admin";
    return "User";
  };

  return (
    <div className="w-full min-w-0 space-y-4">
      {/* PAGE HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-lg font-semibold text-brand-dark sm:text-xl">
          Admin Accounts
        </h1>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:w-auto">
          {isSuperAdmin && (
            <button
              onClick={() => {
                setError("");
                setMessage("");
                setShowCreateModal(true);
              }}
              className="inline-flex min-w-0 items-center justify-center gap-2 rounded-sm bg-brand-primary px-3 py-2.5 text-xs font-medium text-white sm:px-4 sm:text-sm"
            >
              <UserPlus size={16} />
              Create Admin
            </button>
          )}

          <button
            onClick={() => loadUsers(currentPage)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-brand-border bg-brand-white px-3 py-2.5 text-xs font-medium text-brand-dark disabled:opacity-50 sm:px-4 sm:text-sm"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      {error && (
        <div className="break-words rounded-sm border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700 sm:px-4">
          {error}
        </div>
      )}

      {message && (
        <div className="break-words rounded-sm border border-green-200 bg-green-50 px-3 py-2.5 text-sm text-green-700 sm:px-4">
          {message}
        </div>
      )}

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col gap-2.5 rounded-sm border border-brand-border bg-brand-white p-3 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-sm border border-brand-border py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-primary"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="w-full rounded-sm border border-brand-border bg-brand-white px-3 py-2.5 text-sm text-brand-dark outline-none focus:border-brand-primary sm:w-48"
        >
          <option value="all">All Accounts</option>
          <option value="user">Ordinary Users</option>
          <option value="admin">Admins</option>
          <option value="super_admin">Super Admins</option>
        </select>
      </div>

      {/* USERS TABLE */}
      <div className="w-full min-w-0 overflow-hidden rounded-sm border border-brand-border bg-brand-white">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-brand-gray">
            <RefreshCw size={17} className="animate-spin" />
            Loading accounts...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="px-3 py-10 text-center text-sm text-brand-gray">
            No matching accounts found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-brand-light text-brand-gray">
                <tr>
                  <th className="px-3 py-2.5 font-medium">User</th>
                  <th className="px-3 py-2.5 font-medium">Phone</th>
                  <th className="px-3 py-2.5 font-medium">Role</th>
                  <th className="px-3 py-2.5 font-medium">Status</th>
                  <th className="px-3 py-2.5 font-medium">Date Created</th>
                  <th className="px-3 py-2.5 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {filteredUsers.map((account) => {
                  const isSelf = account.id === currentUser?.id;
                  const status = getStatus(account);
                  const isProcessing = processingId === account.id;

                  return (
                    <tr key={account.id} className="text-brand-dark">
                      <td className="max-w-[220px] px-3 py-2.5">
                        <p className="break-words font-medium">
                          {account.name}
                        </p>
                        <p className="mt-0.5 break-all text-xs text-brand-gray">
                          {account.email}
                        </p>
                      </td>

                      <td className="px-3 py-2.5 text-brand-gray">
                        {account.phone || "Not provided"}
                      </td>

                      <td className="px-3 py-2.5">
                        <span className="whitespace-nowrap rounded-sm bg-brand-primary-soft px-2 py-1 text-xs font-medium text-brand-primary">
                          {roleLabel(account.role)}
                        </span>
                      </td>

                      <td className="px-3 py-2.5">
                        <span
                          className={`whitespace-nowrap rounded-sm px-2 py-1 text-xs font-medium ${
                            status === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-3 py-2.5 text-brand-gray">
                        {account.created_at
                          ? new Date(account.created_at).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-3 py-2.5">
                        <div className="flex min-w-[150px] flex-wrap gap-1.5">
                          {isSuperAdmin && account.role === "user" && (
                            <button
                              disabled={isProcessing || isSelf}
                              onClick={() => handleAction(account, "promote")}
                              className="whitespace-nowrap rounded-sm bg-brand-primary px-2.5 py-1.5 text-xs font-medium text-white disabled:opacity-50"
                            >
                              Make Admin
                            </button>
                          )}

                          {isSuperAdmin && account.role === "admin" && (
                            <button
                              disabled={isProcessing || isSelf}
                              onClick={() => handleAction(account, "demote")}
                              className="whitespace-nowrap rounded-sm border border-brand-border px-2.5 py-1.5 text-xs font-medium text-brand-dark disabled:opacity-50"
                            >
                              Demote
                            </button>
                          )}

                          {isSuperAdmin && account.role !== "super_admin" && (
                            <button
                              disabled={isProcessing || isSelf}
                              onClick={() =>
                                handleAction(
                                  account,
                                  status === "Active" ? "suspend" : "unsuspend",
                                )
                              }
                              className="whitespace-nowrap rounded-sm border border-brand-border px-2.5 py-1.5 text-xs font-medium text-brand-dark disabled:opacity-50"
                            >
                              {status === "Active" ? (
                                <>
                                  <UserX size={13} className="mr-1 inline" />
                                  Suspend
                                </>
                              ) : (
                                <>
                                  <UserCheck
                                    size={13}
                                    className="mr-1 inline"
                                  />
                                  Reactivate
                                </>
                              )}
                            </button>
                          )}
                        </div>

                        {isSelf && (
                          <p className="mt-1 text-xs text-brand-gray">
                            Your account
                          </p>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}
        <div className="flex items-center justify-between gap-3 border-t border-brand-border px-3 py-2.5">
          <p className="text-xs text-brand-gray">
            Page {currentPage} of {lastPage}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage <= 1 || loading}
              className="rounded-sm border border-brand-border p-2 text-brand-dark disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage >= lastPage || loading}
              className="rounded-sm border border-brand-border p-2 text-brand-dark disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* CREATE USER MODAL */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 px-3 py-4 sm:items-center sm:px-5 sm:py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCreateModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-user-title"
            className="my-auto w-full max-w-md rounded-sm bg-brand-white p-4 shadow-xl sm:p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2
                id="create-user-title"
                className="text-base font-semibold text-brand-dark sm:text-lg"
              >
                Create a new admin
              </h2>

              <button
                type="button"
                disabled={creating}
                onClick={closeCreateModal}
                className="shrink-0 rounded-sm p-1.5 text-brand-gray hover:bg-brand-light disabled:opacity-50"
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="mt-4 space-y-3">
              {[
                {
                  id: "name",
                  label: "Full Name",
                  type: "text",
                  placeholder: "Enter full name",
                  required: true,
                },
                {
                  id: "email",
                  label: "Email Address",
                  type: "email",
                  placeholder: "Enter email address",
                  required: true,
                },
                {
                  id: "phone",
                  label: "Phone Number",
                  type: "tel",
                  placeholder: "Enter phone number",
                  required: false,
                },
                {
                  id: "password",
                  label: "Password",
                  type: "password",
                  placeholder: "Enter password",
                  required: true,
                },
                {
                  id: "password_confirmation",
                  label: "Confirm Password",
                  type: "password",
                  placeholder: "Confirm password",
                  required: true,
                },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="mb-1 block text-xs font-medium text-brand-dark sm:text-sm"
                  >
                    {field.label}
                  </label>

                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required={field.required}
                    minLength={field.type === "password" ? 6 : undefined}
                    value={formData[field.id]}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    className="w-full rounded-sm border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary"
                  />
                </div>
              ))}

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-3">
                <button
                  type="button"
                  disabled={creating}
                  onClick={closeCreateModal}
                  className="w-full rounded-sm border border-brand-border px-4 py-2.5 text-sm font-medium text-brand-dark disabled:opacity-50 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-brand-primary px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {creating && <RefreshCw size={15} className="animate-spin" />}
                  {creating ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 px-3 py-4 sm:px-5"
          onClick={(e) => {
            if (e.target === e.currentTarget && !processingId) {
              setConfirmation(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            className="my-auto w-full max-w-sm rounded-sm bg-brand-white p-4 shadow-xl sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="confirmation-title"
                className="text-base font-semibold leading-6 text-brand-dark sm:text-lg"
              >
                {confirmation.title}
              </h2>

              <button
                type="button"
                disabled={Boolean(processingId)}
                onClick={() => setConfirmation(null)}
                className="shrink-0 rounded-sm p-1 text-brand-gray hover:bg-brand-light disabled:opacity-50"
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            <p className="mt-3 text-sm leading-6 text-brand-gray">
              {confirmation.description}
            </p>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                disabled={Boolean(processingId)}
                onClick={() => setConfirmation(null)}
                className="w-full rounded-sm border border-brand-border px-4 py-2.5 text-sm font-medium text-brand-dark disabled:opacity-50 sm:w-auto"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={Boolean(processingId)}
                onClick={confirmAction}
                className={`w-full rounded-sm px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${confirmation.buttonClass}`}
              >
                {processingId ? "Processing..." : confirmation.buttonText}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
