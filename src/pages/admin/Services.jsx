import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import {
  getService,
  createService,
  updateService,
  deleteService,
} from "../../api/services";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    is_active: true,
  });

  const [confirmation, setConfirmation] = useState(null);
  const [processingAction, setProcessingAction] = useState(false);

  // Load services
  const fetchServices = async () => {
    try {
      const response = await getService();

      const result = response.data;
      const serviceList = Array.isArray(result) ? result : result?.data || [];

      setServices(serviceList);
    } catch (err) {
      console.error("Failed to load services:", err);
      setError(err.response?.data?.message || "Failed to load services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Open form for creating a service
  const openCreateForm = () => {
    setEditingService(null);

    setFormData({
      name: "",
      description: "",
      is_active: true,
    });

    setError("");
    setShowForm(true);
  };

  // Open form for editing a service
  const openEditForm = (service) => {
    setEditingService(service);

    setFormData({
      name: service.name || "",
      description: service.description || "",
      is_active: Boolean(service.is_active),
    });

    setError("");
    setShowForm(true);
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Save service
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Please enter the service name.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const serviceData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        is_active: formData.is_active,
      };

      if (editingService) {
        await updateService(editingService.id, serviceData);
      } else {
        await createService(serviceData);
      }

      setShowForm(false);
      setEditingService(null);

      await fetchServices();
    } catch (err) {
      console.error("Failed to save service:", err);

      setError(err.response?.data?.message || "Failed to save service.");
    } finally {
      setSaving(false);
    }
  };

  // Open delete confirmation
  const askDeleteConfirmation = (service) => {
    setConfirmation({
      type: "delete",
      service,
      title: "Delete Service",
      description:
        "Are you sure you want to delete this service? This action cannot be undone.",
    });
  };

  // Open status confirmation
  const askStatusConfirmation = (service) => {
    setConfirmation({
      type: "status",
      service,
      title: service.is_active ? "Deactivate Service" : "Activate Service",
      description: service.is_active
        ? "This service will become inactive."
        : "This service will become active.",
    });
  };

  // Perform confirmed action
  const confirmAction = async () => {
    if (!confirmation) return;

    const { type, service } = confirmation;

    try {
      setProcessingAction(true);
      setError("");

      if (type === "delete") {
        await deleteService(service.id);
      }

      if (type === "status") {
        await updateService(service.id, {
          is_active: !service.is_active,
        });
      }

      setConfirmation(null);
      await fetchServices();
    } catch (err) {
      console.error("Service action failed:", err);

      setError(err.response?.data?.message || "The requested action failed.");
    } finally {
      setProcessingAction(false);
    }
  };

  // Filter services
  const filteredServices = services.filter((service) =>
    service.name?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Services</h1>
        </div>

        <button
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-primary-dark"
        >
          <Plus size={18} />
          Add Service
        </button>
      </div>

      {/* Error message */}
      {error && !showForm && (
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Search */}
      <div className="relative w-full sm:max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray"
        />

        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-sm border border-brand-border bg-brand-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-primary"
        />
      </div>

      {/* Services table */}
      <div className="overflow-hidden rounded-sm border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-white">
              <tr>
                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Service
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Description
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Status
                </th>

                <th className="px-3 py-2.5 text-right font-semibold text-brand-dark">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-3 py-6 text-center text-brand-gray"
                  >
                    Loading services...
                  </td>
                </tr>
              ) : filteredServices.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-3 py-6 text-center text-brand-gray"
                  >
                    No services found.
                  </td>
                </tr>
              ) : (
                filteredServices.map((service) => (
                  <tr key={service.id} className="hover:bg-brand-light/50">
                    <td className="px-3 py-2.5 font-medium text-gray-600">
                      {service.name}
                    </td>

                    <td className="max-w-md px-3 py-2.5 text-brand-gray">
                      <p className="line-clamp-2">
                        {service.description || "No description provided"}
                      </p>
                    </td>

                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-flex rounded-sm px-2 py-1 text-xs font-medium ${
                          service.is_active
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {service.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-3 py-2.5">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openEditForm(service)}
                          title="Edit service"
                          className="rounded-sm p-1.5 text-brand-primary hover:bg-brand-primary-soft"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => askStatusConfirmation(service)}
                          title={
                            service.is_active
                              ? "Deactivate service"
                              : "Activate service"
                          }
                          className="rounded-sm p-1.5 text-brand-gray hover:bg-brand-light"
                        >
                          {service.is_active ? (
                            <XCircle size={16} />
                          ) : (
                            <CheckCircle2 size={16} />
                          )}
                        </button>

                        <button
                          onClick={() => askDeleteConfirmation(service)}
                          title="Delete service"
                          className="rounded-sm p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit service modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-sm bg-white shadow-xl">
            <div className="flex items-center justify-between px-5 py-4">
              <h2 className="text-lg font-semibold text-brand-dark">
                {editingService ? "Edit Service" : "Add Service"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                disabled={saving}
                className="rounded-sm p-2 text-brand-gray hover:bg-brand-light"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              {error && (
                <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-brand-dark">
                  Service Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter service name"
                  required
                  className="w-full rounded-sm border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-brand-dark">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe the service..."
                  className="w-full resize-none rounded-sm border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary"
                />
              </div>

              <label className="flex items-center gap-3 text-sm text-brand-dark">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                  className="h-4 w-4 accent-brand-primary"
                />
                Make this service active
              </label>

              <div className="flex justify-end gap-3  border-brand-border pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                  className="rounded-sm border border-brand-border px-4 py-2.5 text-sm font-medium text-brand-dark hover:bg-brand-light"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-sm bg-brand-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-primary-dark disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingService
                      ? "Save Changes"
                      : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation dialog */}
      {confirmation && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-sm bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-sm bg-red-50 p-3 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <h2 className="text-lg font-semibold text-brand-dark">
                {confirmation.title}
              </h2>
            </div>

            <p className="text-sm leading-6 text-brand-gray">
              {confirmation.description}
            </p>

            <p className="mt-3 text-sm font-semibold text-brand-dark">
              {confirmation.service.name}
            </p>

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setConfirmation(null)}
                disabled={processingAction}
                className="rounded-sm border border-brand-border px-4 py-2.5 text-sm font-medium text-brand-dark hover:bg-brand-light"
              >
                Cancel
              </button>

              <button
                onClick={confirmAction}
                disabled={processingAction}
                className="rounded-sm bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {processingAction ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
