
const SESSION_EXPIRED_EVENT = "Fermi:session-expired";

// EMIT SESSION EXPIRED EVENT.
export function emitSessionExpired() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(SESSION_EXPIRED_EVENT)
    );
  }
}

// LISTEN FOR SESSION EXPIRATION.
export function onSessionExpiry(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener(
    SESSION_EXPIRED_EVENT,
    callback
  );

  // RETURN CLEANUP FUNCTION.
  return () => {
    window.removeEventListener(
      SESSION_EXPIRED_EVENT,
      callback
    );
  };
}

