import { useEffect, useSyncExternalStore } from "react";

/**
 * Extra breadcrumb segments for in-page sub-screens that don't have their own
 * route (e.g. Community → Amenities → Payment). The Topbar appends them after
 * the route-derived breadcrumb.
 */
let detail: string | undefined;
const listeners = new Set<() => void>();

const setBreadcrumbDetail = (next: string | undefined) => {
  if (detail === next) return;
  detail = next;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => detail;

export const useBreadcrumbDetailValue = () =>
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

/** Publishes `value` as the breadcrumb detail while the caller is mounted. */
export const useBreadcrumbDetail = (value: string | undefined) => {
  useEffect(() => {
    setBreadcrumbDetail(value);
  }, [value]);

  useEffect(() => () => setBreadcrumbDetail(undefined), []);
};
