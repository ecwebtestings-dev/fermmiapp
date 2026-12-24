import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  FolderKanban,
  BriefcaseBusiness,
  CalendarDays,
  MessageSquare,
  Users,
  ClipboardList,
  LogOut,
  Menu,
  X,
  Bell,
  Trash2,
  CheckCheck,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../context/Authcontext";

import {
  getNotifications,
  markNotificationsAsRead,
  deleteNotification,
} from "../api/notifications";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Notification states
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(true);
  const [notificationError, setNotificationError] = useState("");
  const [processingNotification, setProcessingNotification] = useState(null);
  const [markingAllRead, setMarkingAllRead] = useState(false);

  const isSuperAdmin = user?.role === "super_admin";

  const navigation = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Services",
      path: "/services",
      icon: BriefcaseBusiness,
    },
    {
      name: "Appointments",
      path: "/appointments",
      icon: CalendarDays,
    },
    {
      name: "Messages & Enquiries",
      path: "/inquiries",
      icon: MessageSquare,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: FolderKanban,
    },
    ...(isSuperAdmin
      ? [
          {
            name: "Admin Accounts",
            path: "/admin-accounts",
            icon: Users,
          },
          {
            name: "Audit Logs",
            path: "/audit-logs",
            icon: ClipboardList,
          },
        ]
      : []),
  ];

  // Fetch notifications
  const loadNotifications = async () => {
    try {
      setNotificationError("");

      const response = await getNotifications();
      const result = response.data;

      setNotifications(
        Array.isArray(result?.notifications) ? result.notifications : [],
      );

      setUnreadCount(Number(result?.unread_count) || 0);
    } catch (error) {
      console.error("Failed to load notifications:", error);

      setNotificationError(
        error.response?.data?.message || "Unable to load notifications.",
      );
    } finally {
      setNotificationLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    if (markingAllRead || unreadCount === 0) return;

    try {
      setMarkingAllRead(true);

      const response = await markNotificationsAsRead();

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          read_at: notification.read_at || new Date().toISOString(),
        })),
      );

      setUnreadCount(Number(response.data?.unread_count) || 0);
    } catch (error) {
      console.error("Failed to mark notifications as read:", error);

      setNotificationError(
        error.response?.data?.message ||
          "Unable to mark notifications as read.",
      );
    } finally {
      setMarkingAllRead(false);
    }
  };

  // Delete an individual notification
  const handleDeleteNotification = async (notification) => {
    if (processingNotification === notification.id) return;

    try {
      setProcessingNotification(notification.id);

      await deleteNotification(notification.id);

      setNotifications((previous) =>
        previous.filter((item) => item.id !== notification.id),
      );

      if (!notification.read_at) {
        setUnreadCount((previous) => Math.max(0, previous - 1));
      }
    } catch (error) {
      console.error("Failed to delete notification:", error);

      setNotificationError(
        error.response?.data?.message || "Unable to delete notification.",
      );
    } finally {
      setProcessingNotification(null);
    }
  };

  // Get a readable notification message
  const getNotificationMessage = (notification) => {
    const data = notification.data;

    if (typeof data === "string") {
      return data;
    }

    if (Array.isArray(data)) {
      const message = data.find(
        (item) =>
          typeof item === "string" ||
          (item &&
            typeof item === "object" &&
            (item.message || item.title || item.description || item.body)),
      );

      if (typeof message === "string") return message;

      if (message) {
        return (
          message.message ||
          message.title ||
          message.description ||
          message.body
        );
      }

      return (
        notification.type
          ?.split("\\")
          .pop()
          ?.replace(/([A-Z])/g, " $1")
          .trim() || "New notification"
      );
    }

    if (data && typeof data === "object") {
      return (
        data.message ||
        data.title ||
        data.description ||
        data.body ||
        "New notification"
      );
    }

    return (
      notification.type
        ?.split("\\")
        .pop()
        ?.replace(/([A-Z])/g, " $1")
        .trim() || "New notification"
    );
  };

  // Format notification date
  const formatNotificationDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Logout
  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);
      await logout();
      navigate("/login", { replace: true });
    } catch {
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  // Navigation link styles
  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-[#087fe5] text-white"
        : "text-gray-600 hover:bg-[#f1f6fc] hover:text-[#087fe5]"
    }`;

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#f7f9fc]">
      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-full w-64 shrink-0 flex-col border-r border-[#e2e8f0] bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* DESKTOP BRAND */}
        <div className="hidden h-16 shrink-0 items-center border-b border-[#e2e8f0] px-5 lg:flex">
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-[#061426]">
              FERMI
            </h1>

            <p className="text-[9px] font-semibold tracking-[0.16em] text-[#087fe5]">
              ELECTRICAL & IT SOLUTIONS
            </p>
          </div>
        </div>

        {/* MOBILE SIDEBAR HEADER */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#e2e8f0] px-4 lg:hidden">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Navigation
          </p>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-500 hover:text-[#087fe5]"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={linkClasses}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <div className="shrink-0 border-t border-[#e2e8f0] p-3">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
          >
            <LogOut size={19} />
            {loggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        {/* HEADER */}
        <header className="relative z-30 flex h-16 shrink-0 items-center justify-between border-b border-[#e2e8f0] bg-white px-3 sm:px-6 lg:px-8">
          {/* MOBILE MENU AND BRAND */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 text-[#061426] hover:text-[#087fe5] lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </button>

            {/* MOBILE BRAND */}
            <div className="min-w-0 lg:hidden">
              <h1 className="text-xl font-bold leading-tight tracking-wide text-[#061426] sm:text-2xl">
                FERMI
              </h1>

              <p className="whitespace-nowrap text-[8px] font-semibold tracking-[0.12em] text-[#087fe5] sm:text-[9px] sm:tracking-[0.16em]">
                ELECTRICAL & IT SOLUTIONS
              </p>
            </div>
          </div>

          {/* RIGHT: NOTIFICATIONS AND USER PROFILE */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            {/* NOTIFICATIONS */}
            <div className="relative">
              <button
                onClick={() => setNotificationOpen((previous) => !previous)}
                className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-600 hover:bg-[#f1f6fc] hover:text-[#087fe5]"
                aria-label="Notifications"
                aria-expanded={notificationOpen}
              >
                <Bell size={20} strokeWidth={1.8} />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {notificationOpen && (
                <>
                  {/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */}
                  <button
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setNotificationOpen(false)}
                    aria-label="Close notifications"
                  />

                  <div className="absolute right-0 top-12 z-50 w-[min(360px,calc(100vw-1.5rem))] overflow-hidden rounded-md border border-[#e2e8f0] bg-white shadow-lg">
                    {/* DROPDOWN HEADER */}
                    <div className="flex items-center justify-between border-b border-[#e2e8f0] px-4 py-3">
                      <div>
                        <h3 className="text-sm font-semibold text-[#061426]">
                          Notifications
                        </h3>

                        <p className="mt-0.5 text-xs text-gray-500">
                          {unreadCount} unread
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={loadNotifications}
                          disabled={notificationLoading}
                          title="Refresh notifications"
                          className="rounded-sm p-1.5 text-gray-500 hover:bg-[#f1f6fc] hover:text-[#087fe5] disabled:opacity-50"
                        >
                          <RefreshCw
                            size={15}
                            className={
                              notificationLoading ? "animate-spin" : ""
                            }
                          />
                        </button>

                        <button
                          onClick={() => setNotificationOpen(false)}
                          className="rounded-sm p-1.5 text-gray-500 hover:bg-[#f1f6fc]"
                          aria-label="Close notifications"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>

                    {/* MARK ALL AS READ */}
                    {unreadCount > 0 && (
                      <div className="flex justify-end border-b border-[#e2e8f0] px-4 py-2">
                        <button
                          onClick={handleMarkAllAsRead}
                          disabled={markingAllRead}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#087fe5] hover:underline disabled:opacity-50"
                        >
                          <CheckCheck size={14} />
                          {markingAllRead ? "Updating..." : "Mark all as read"}
                        </button>
                      </div>
                    )}

                    {/* ERROR */}
                    {notificationError && (
                      <div className="flex items-start gap-2 border-b border-red-100 bg-red-50 px-4 py-3 text-xs text-red-600">
                        <AlertCircle size={15} className="mt-0.5 shrink-0" />
                        <span>{notificationError}</span>
                      </div>
                    )}

                    {/* NOTIFICATION LIST */}
                    <div className="max-h-[min(420px,60dvh)] overflow-y-auto">
                      {notificationLoading && notifications.length === 0 ? (
                        <div className="px-4 py-10 text-center text-sm text-gray-500">
                          Loading notifications...
                        </div>
                      ) : notifications.length === 0 ? (
                        <div className="px-4 py-10 text-center">
                          <Bell
                            size={25}
                            className="mx-auto mb-2 text-gray-300"
                          />

                          <p className="text-sm font-medium text-gray-600">
                            No notifications
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            You're all caught up.
                          </p>
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`flex items-start gap-3 border-b border-[#e2e8f0] px-4 py-3 last:border-b-0 ${
                              !notification.read_at
                                ? "bg-[#f1f7fe]"
                                : "bg-white"
                            }`}
                          >
                            {/* UNREAD INDICATOR */}
                            <div className="mt-1 h-2 w-2 shrink-0">
                              {!notification.read_at && (
                                <span className="block h-2 w-2 rounded-full bg-[#087fe5]" />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="break-words text-sm text-[#061426]">
                                {getNotificationMessage(notification)}
                              </p>

                              <p className="mt-1 text-xs text-gray-400">
                                {formatNotificationDate(
                                  notification.created_at,
                                )}
                              </p>
                            </div>

                            <button
                              onClick={() =>
                                handleDeleteNotification(notification)
                              }
                              disabled={
                                processingNotification === notification.id
                              }
                              title="Delete notification"
                              aria-label="Delete notification"
                              className="shrink-0 rounded-sm p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                            >
                              {processingNotification === notification.id ? (
                                <RefreshCw size={15} className="animate-spin" />
                              ) : (
                                <Trash2 size={15} />
                              )}
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* USER PROFILE */}
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#061426]">
                {user?.name}
              </p>

              <p className="text-xs capitalize text-gray-500">
                {user?.role?.replace("_", " ")}
              </p>
            </div>

            {/* USER AVATAR */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087fe5]/10 text-sm font-semibold text-[#087fe5]">
              {user?.name?.charAt(0)?.toUpperCase() || "F"}
            </div>
          </div>
        </header>

        {/* SCROLLABLE PAGE CONTENT */}
        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
