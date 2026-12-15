// localStorage throws (NS_ERROR_FAILURE in Firefox, SecurityError in other
// browsers) when storage is disabled or blocked — private browsing with
// storage off, strict cookie/privacy settings, some sandboxed iframes, etc.
// These wrappers make every read/write a no-op instead of crashing React.
export function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
