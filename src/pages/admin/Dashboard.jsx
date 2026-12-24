import { useEffect, useState } from "react";

import {
  Users,
  BriefcaseBusiness,
  CalendarDays,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../context/Authcontext";

import { getUsers } from "../../api/users";
import { getService } from "../../api/services";
import { getAppointments } from "../../api/appointment";
import { getInquiries } from "../../api/inquiry";

// Extract total records from different API response structures
const getTotal = (response) => {
  const result = response?.data ?? response;

  if (Array.isArray(result)) {
    return result.length;
  }

  if (typeof result?.total === "number") {
    return result.total;
  }

  if (typeof result?.meta?.total === "number") {
    return result.meta.total;
  }

  if (Array.isArray(result?.data)) {
    return result.data.length;
  }

  if (result?.data && typeof result.data === "object") {
    return getTotal({ data: result.data });
  }

  return 0;
};

const Dashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    users: "—",
    services: "—",
    appointments: "—",
    inquiries: "—",
  });

  useEffect(() => {
    const fetchDashboardStats = async () => {
      const requests = [
        { key: "users", request: getUsers },
        { key: "services", request: getService },
        { key: "appointments", request: getAppointments },
        { key: "inquiries", request: getInquiries },
      ];

      const results = await Promise.allSettled(
        requests.map(({ request }) => request({ page: 1 })),
      );

      setStats((previousStats) => {
        const updatedStats = { ...previousStats };

        results.forEach((result, index) => {
          const key = requests[index].key;

          if (result.status === "fulfilled") {
            updatedStats[key] = getTotal(result.value);
          } else {
            console.error(`Failed to load ${key} statistics:`, result.reason);
          }
        });

        return updatedStats;
      });
    };

    fetchDashboardStats();
  }, []);

  const summaryCards = [
    {
      title: "Total Users",
      value: stats.users,
      icon: Users,
      path: "/users",
    },
    {
      title: "Total Services",
      value: stats.services,
      icon: BriefcaseBusiness,
      path: "/services",
    },
    {
      title: "Appointments",
      value: stats.appointments,
      icon: CalendarDays,
      path: "/appointments",
    },
    {
      title: "Messages & Enquiries",
      value: stats.inquiries,
      icon: MessageSquare,
      path: "/inquiries",
    },
  ];

  return (
    <div className="space-y-5">
      {/* PAGE INTRODUCTION */}
      <div className="space-y-3">
        <h1 className="text-xl font-semibold text-[#061426] sm:text-2xl">
          Overview
        </h1>

        <div className="relative overflow-hidden rounded-sm bg-[#087fe5] px-4 py-5 text-white sm:px-6 sm:py-6">
          <div className="relative z-10">
            <p className="text-lg font-semibold sm:text-xl">
              Welcome back, {user?.name || "Admin"}!
            </p>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90">
              Welcome to the FERMI administration dashboard. Here's an overview
              of your activities and operations.
            </p>
          </div>

          <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 right-20 h-32 w-32 rounded-full bg-white/10" />
        </div>
      </div>

      {/* SUMMARY STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.title}
              to={card.path}
              className="rounded-sm border border-[#e2e8f0] bg-white p-4 transition-colors hover:border-[#087fe5]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#087fe5]/10 text-[#087fe5]">
                  <Icon size={19} />
                </div>

                <ArrowUpRight size={17} className="text-gray-400" />
              </div>

              <p className="mt-4 text-sm text-gray-500">{card.title}</p>

              <h2 className="mt-1 text-2xl font-semibold text-[#061426]">
                {card.value}
              </h2>
            </Link>
          );
        })}
      </div>

      {/* RECENT ACTIVITY */}
      <section className="rounded-sm border border-[#e2e8f0] bg-white">
        <div className="px-4 py-3">
          <h2 className="font-semibold text-[#061426]">Recent Activity</h2>

          <p className="mt-1 text-xs text-gray-500">
            Recent updates across your dashboard.
          </p>
        </div>

        <div className="px-4 py-10 text-center">
          <p className="text-sm text-gray-500">
            Activity information will appear here.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
