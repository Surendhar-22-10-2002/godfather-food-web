/**
 * Tiny module-level gate for route commits that are wrapped in a View
 * Transition. While a route commit is running, mount-time entrance animations
 * (Reveal / StaggerItem) must start at their final state so the incoming
 * View Transition snapshot is fully visible instead of capturing opacity: 0.
 *
 * A component that mounts while the gate is open remembers that for its whole
 * lifetime, so a lazily-loaded framer-motion swap later cannot replay a hidden
 * initial state after the transition has finished.
 */
let suppressed = false;

export function isEntranceSuppressed() {
  return suppressed;
}

export function setEntranceSuppressed(value) {
  suppressed = Boolean(value);
}
