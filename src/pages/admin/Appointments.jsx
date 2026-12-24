import { useEffect, useMemo, useRef, useState } from "react";

import {
  Search,
  RefreshCw,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

import { getAppointments } from "../../api/appointment";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalAppointments, setTotalAppointments] = useState(0);

  const hasFetched = useRef(false);

  // Fetch appointments
  const fetchAppointments = async (page = 1) => {
    try {
      setError("");

      const response = await getAppointments({ page });
      const result = response.data;

      let appointmentList = null;

      if (Array.isArray(result)) {
        appointmentList = result;
      } else if (Array.isArray(result?.data)) {
        appointmentList = result.data;
      } else if (Array.isArray(result?.data?.data)) {
        appointmentList = result.data.data;
      }

      if (!appointmentList) {
        throw new Error(
          "The server returned an invalid appointments response.",
        );
      }

      setAppointments(appointmentList);
      setCurrentPage(result.current_page || 1);
      setLastPage(result.last_page || 1);
      setTotalAppointments(result.total ?? appointmentList.length);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load appointments. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchAppointments(1);
    }
  }, []);

  // Search and filter
  const filteredAppointments = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return appointments.filter((appointment) => {
      const name = appointment.full_name?.toLowerCase() || "";
      const phone = appointment.phone?.toLowerCase() || "";
      const service = appointment.service?.name?.toLowerCase() || "";
      const status = appointment.status?.toLowerCase() || "";

      const matchesSearch =
        name.includes(searchValue) ||
        phone.includes(searchValue) ||
        service.includes(searchValue);

      const matchesStatus = statusFilter === "all" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  // Format preferred date
  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date.replace(" ", "T"));

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Format submission date
  const formatDateTime = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // Status styling
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-amber-50 text-amber-700";

      case "approved":
      case "confirmed":
        return "bg-green-50 text-green-700";

      case "completed":
        return "bg-blue-50 text-blue-700";

      case "cancelled":
      case "rejected":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // Pagination
  const goToPage = (page) => {
    if (page >= 1 && page <= lastPage && page !== currentPage) {
      setLoading(true);
      fetchAppointments(page);
    }
  };

  // Refresh current page
  const handleRefresh = () => {
    setLoading(true);
    fetchAppointments(currentPage);
  };

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Appointments</h1>

        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />

          <div>
            <p className="font-medium">Unable to load appointments</p>

            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Search and filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer, phone or service..."
            className="w-full rounded-sm border border-brand-border bg-brand-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-primary"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-sm border border-brand-border bg-brand-white px-3 py-2.5 text-sm text-brand-dark outline-none focus:border-brand-primary"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Appointments table */}
      <div className="overflow-hidden rounded-sm border border-brand-border bg-brand-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-border bg-brand-light">
              <tr>
                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Customer
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Service
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Preferred Date
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Location
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {loading && appointments.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-3 py-6 text-center text-brand-gray"
                  >
                    Loading appointments...
                  </td>
                </tr>
              ) : filteredAppointments.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-3 py-6 text-center text-brand-gray"
                  >
                    {appointments.length === 0
                      ? "No appointments available."
                      : "No appointments match your search or filter."}
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((appointment) => (
                  <tr
                    key={appointment.id}
                    onClick={() => setSelectedAppointment(appointment)}
                    className="cursor-pointer hover:bg-brand-light/50"
                    title="View appointment details"
                  >
                    <td className="px-3 py-2.5">
                      <p className="font-medium text-brand-dark">
                        {appointment.full_name}
                      </p>

                      <p className="mt-0.5 text-xs text-brand-gray">
                        {appointment.phone}
                      </p>
                    </td>

                    <td className="px-3 py-2.5 text-brand-dark">
                      {appointment.service?.name || "Service unavailable"}
                    </td>

                    <td className="px-3 py-2.5 text-brand-dark">
                      {formatDate(appointment.preferred_date)}
                    </td>

                    <td className="max-w-xs truncate px-3 py-2.5 text-brand-gray">
                      {appointment.location || "Not provided"}
                    </td>

                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-flex rounded-sm px-2 py-1 text-xs font-medium ${getStatusStyle(
                          appointment.status,
                        )}`}
                      >
                        {appointment.status || "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && appointments.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-brand-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-brand-gray">
              Page {currentPage} of {lastPage}
              {" · "}
              {totalAppointments} appointments
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="rounded-sm border border-brand-border p-1.5 text-brand-dark hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="px-2 text-sm text-brand-dark">
                {currentPage}
              </span>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= lastPage}
                className="rounded-sm border border-brand-border p-1.5 text-brand-dark hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Appointment details modal */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
              <div>
                <h2 className="text-lg font-semibold text-brand-dark">
                  Appointment Details
                </h2>

                <p className="mt-1 text-xs text-brand-gray">
                  Appointment #{selectedAppointment.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedAppointment(null)}
                className="rounded-sm p-2 text-brand-gray hover:bg-brand-light"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-brand-gray">Current Status</span>

                <span
                  className={`rounded-sm px-2 py-1 text-xs font-medium ${getStatusStyle(
                    selectedAppointment.status,
                  )}`}
                >
                  {selectedAppointment.status || "Unknown"}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-brand-gray">Customer Name</p>

                  <p className="mt-1 text-sm font-medium text-brand-dark">
                    {selectedAppointment.full_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-brand-gray">Phone Number</p>

                  <p className="mt-1 text-sm font-medium text-brand-dark">
                    {selectedAppointment.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-brand-gray">Preferred Date</p>

                  <p className="mt-1 text-sm font-medium text-brand-dark">
                    {formatDate(selectedAppointment.preferred_date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-brand-gray">Location</p>

                  <p className="mt-1 text-sm font-medium text-brand-dark">
                    {selectedAppointment.location || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="border-t border-brand-border pt-4">
                <p className="text-sm font-semibold text-brand-dark">
                  Requested Service
                </p>

                <p className="mt-2 text-sm font-medium text-brand-dark">
                  {selectedAppointment.service?.name || "Service unavailable"}
                </p>

                <p className="mt-1 text-xs text-brand-gray">
                  Service ID: #{selectedAppointment.service_id}
                </p>
              </div>

              <div className="border-t border-brand-border pt-4">
                <p className="text-sm font-semibold text-brand-dark">
                  Project Details
                </p>

                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-brand-gray">
                  {selectedAppointment.project_details ||
                    "No project details provided."}
                </p>
              </div>

              <div className="border-t border-brand-border pt-4">
                <p className="text-xs text-brand-gray">Submitted On</p>

                <p className="mt-1 text-sm text-brand-dark">
                  {formatDateTime(selectedAppointment.created_at)}
                </p>
              </div>

              <div className="flex justify-end border-t border-brand-border pt-4">
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="rounded-sm bg-brand-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-primary-dark"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
