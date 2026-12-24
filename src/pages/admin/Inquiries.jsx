import { useEffect, useMemo, useState } from "react";

import {
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

import { getInquiries } from "../../api/inquiry";

export default function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalInquiries, setTotalInquiries] = useState(0);

const fetchInquiries = async (page = 1) => {
  try {
    const response = await getInquiries({ page });
    const result = response.data;

    console.log("Inquiries API response:", result);

    const possibleResponses = [result, result?.data, result?.data?.data];

    const inquiryList = possibleResponses.find(Array.isArray);

    if (!inquiryList) {
      throw new Error("The server returned an unexpected inquiries response.");
    }

    const pagination = possibleResponses.find(
      (item) => item && !Array.isArray(item) && Array.isArray(item.data),
    );

    setError("");
    setInquiries(inquiryList);
    setCurrentPage(pagination?.current_page || 1);
    setLastPage(pagination?.last_page || 1);
    setTotalInquiries(pagination?.total ?? inquiryList.length);
  } catch (err) {
    console.error("Failed to fetch inquiries:", err);

    setError(
      err.response?.data?.message ||
        err.message ||
        "Unable to load inquiries. Please try again.",
    );
  } finally {
    setLoading(false);
  }

  
};

  useEffect(() => {
    fetchInquiries(1);
  }, []);

  // Search inquiries
  const filteredInquiries = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return inquiries;

    return inquiries.filter((inquiry) =>
      [inquiry.full_name, inquiry.email, inquiry.phone, inquiry.subject].some(
        (value) =>
          String(value || "")
            .toLowerCase()
            .includes(searchValue),
      ),
    );
  }, [inquiries, search]);

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Pagination
  const goToPage = (page) => {
    if (page >= 1 && page <= lastPage && page !== currentPage) {
      fetchInquiries(page);
    }
  };

  return (
    <div className="space-y-4">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-brand-dark">Inquiries</h1>

          <p className="mt-1 text-sm text-brand-gray">
            View and review messages submitted by customers.
          </p>
        </div>

        <button
          onClick={() => fetchInquiries(currentPage)}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-brand-border bg-brand-white px-3 py-2 text-sm font-medium text-brand-dark hover:bg-brand-light disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />

          <div>
            <p className="font-medium">Unable to load inquiries</p>
            <p className="mt-1">{error}</p>

            <button
              onClick={() => fetchInquiries(currentPage)}
              className="mt-2 font-medium underline"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone or subject..."
            className="w-full rounded-sm border border-brand-border bg-brand-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-primary"
          />
        </div>

        <p className="text-sm text-brand-gray">{totalInquiries} inquiries</p>
      </div>

      {/* Inquiries table */}
      <div className="overflow-hidden rounded-sm border border-brand-border bg-brand-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-border bg-brand-light">
              <tr>
                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Customer
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Contact
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Subject
                </th>
                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Details
                </th>

                <th className="px-3 py-2.5 font-semibold text-brand-dark">
                  Submitted On
                </th>

               
              </tr>
            </thead>

            <tbody className="divide-y divide-brand-border">
              {loading && inquiries.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-3 py-10 text-center text-brand-gray"
                  >
                    Loading inquiries...
                  </td>
                </tr>
              ) : filteredInquiries.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-3 py-10 text-center text-brand-gray"
                  >
                    {inquiries.length === 0
                      ? "No inquiries found."
                      : "No inquiries match your search."}
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((inquiry) => (
                  <tr
                    key={inquiry.id}
                    className="transition-colors hover:bg-brand-light/50"
                  >
                    <td className="px-3 py-2.5">
                      <p className="font-medium text-brand-dark">
                        {inquiry.full_name || "Unknown"}
                      </p>
                    </td>

                    <td className="px-3 py-2.5">
                      <p className="text-brand-dark">
                        {inquiry.email || "No email"}
                      </p>

                      <p className="mt-0.5 text-xs text-brand-gray">
                        {inquiry.phone || "No phone"}
                      </p>
                    </td>

                    <td className="max-w-xs px-3 py-2.5">
                      <p className="truncate font-medium text-brand-dark">
                        {inquiry.subject || "No subject"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-3 py-2.5 text-brand-gray">
                      {formatDate(inquiry.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && inquiries.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-brand-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-brand-gray">
              Page {currentPage} of {lastPage}
              {" · "}
              {totalInquiries} inquiries
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1 || loading}
                className="rounded-sm border border-brand-border p-1.5 text-brand-dark hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="px-2 text-sm text-brand-dark">
                {currentPage}
              </span>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= lastPage || loading}
                className="rounded-sm border border-brand-border p-1.5 text-brand-dark hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
