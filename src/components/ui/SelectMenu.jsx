import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';

const TYPEAHEAD_TIMEOUT = 650;

/**
 * Premium custom dropdown that replaces the browser's unstyled native select.
 * The trigger is a combobox button (focus never leaves it), the options render
 * in a portal so they are never clipped by drawers or overflow-hidden cards,
 * and the listbox supports full keyboard control + type-ahead.
 */
export function SelectMenu({
  id,
  value,
  onChange,
  options,
  placeholder = null,
  label,
  labelledBy,
  describedBy,
  invalid = false,
  disabled = false,
  name,
  variant = 'default',
  leadingIcon = null,
  className = '',
  onBlur,
  menuMinWidth = 240,
}) {
  const reactId = useId();
  const triggerId = id || `select-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const listId = `${triggerId}-listbox`;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [placement, setPlacement] = useState({ top: 0, left: 0, width: 0, maxHeight: 300, above: false });
  const triggerRef = useRef(null);
  const popRef = useRef(null);
  const typeahead = useRef({ buffer: '', timer: null });

  const entries = useMemo(
    () => (placeholder ? [{ value: '', label: placeholder, placeholder: true }, ...options] : options),
    [options, placeholder],
  );

  const selectedIndex = useMemo(
    () => entries.findIndex((option) => String(option.value) === String(value ?? '')),
    [entries, value],
  );
  const selected = selectedIndex >= 0 ? entries[selectedIndex] : null;
  const showingPlaceholder = !selected || selected.placeholder;
  const displayPlaceholder = placeholder || 'Select an option…';

  const close = useCallback((refocus = false) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const selectIndex = useCallback(
    (index) => {
      const option = entries[index];
      if (!option) return;
      if (String(option.value) !== String(value ?? '')) onChange?.(option.value);
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    },
    [entries, onChange, value],
  );

  const openAt = useCallback(
    (index) => {
      setActiveIndex(Math.max(0, Math.min(entries.length - 1, index)));
      setOpen(true);
    },
    [entries.length],
  );

  // Position the portalled listbox against the trigger, flipping above when
  // there is not enough room below. Re-runs on scroll/resize while open.
  useLayoutEffect(() => {
    if (!open) return undefined;

    const place = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const width = Math.min(Math.max(rect.width, menuMinWidth), viewportWidth - 16);
      const left = Math.min(Math.max(rect.left, 8), Math.max(8, viewportWidth - width - 8));
      const spaceBelow = viewportHeight - rect.bottom - 10;
      const spaceAbove = rect.top - 10;
      const pop = popRef.current;
      const naturalHeight = pop ? pop.scrollHeight : Math.min(entries.length * 46 + 12, 320);
      const desiredHeight = Math.min(naturalHeight, 320);
      const above = spaceBelow < desiredHeight && spaceAbove > spaceBelow;
      const available = Math.max(120, (above ? spaceAbove : spaceBelow) - 6);
      const maxHeight = Math.min(320, available);
      const height = Math.min(naturalHeight, maxHeight);
      const top = above ? Math.max(8, rect.top - 6 - height) : rect.bottom + 6;
      setPlacement({ top, left, width, maxHeight, above });
    };

    place();
    const raf = requestAnimationFrame(place);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, entries.length, menuMinWidth]);

  // Keep the highlighted option visible inside a scrollable listbox.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const node = popRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  // Close when clicking/tapping anywhere outside the trigger or listbox.
  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (event) => {
      if (triggerRef.current?.contains(event.target)) return;
      if (popRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => document.removeEventListener('pointerdown', handlePointerDown, true);
  }, [open]);

  useEffect(
    () => () => {
      if (typeahead.current.timer) window.clearTimeout(typeahead.current.timer);
    },
    [],
  );

  const handleKeyDown = (event) => {
    if (disabled) return;
    const lastIndex = entries.length - 1;
    const { key } = event;

    if (key === 'ArrowDown') {
      event.preventDefault();
      if (!open) openAt(selectedIndex >= 0 ? selectedIndex : 0);
      else setActiveIndex((index) => (index >= lastIndex ? 0 : index + 1));
      return;
    }
    if (key === 'ArrowUp') {
      event.preventDefault();
      if (!open) openAt(selectedIndex >= 0 ? selectedIndex : lastIndex);
      else setActiveIndex((index) => (index <= 0 ? lastIndex : index - 1));
      return;
    }
    if (key === 'Home' && open) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }
    if (key === 'End' && open) {
      event.preventDefault();
      setActiveIndex(lastIndex);
      return;
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (!open) openAt(selectedIndex >= 0 ? selectedIndex : 0);
      else selectIndex(activeIndex);
      return;
    }
    if (key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    if (key === 'Tab' && open) {
      setOpen(false);
      return;
    }
    if (key.length === 1 && /[a-z0-9]/i.test(key)) {
      event.preventDefault();
      const buffer = (typeahead.current.buffer + key).toLowerCase().slice(-12);
      typeahead.current.buffer = buffer;
      if (typeahead.current.timer) window.clearTimeout(typeahead.current.timer);
      typeahead.current.timer = window.setTimeout(() => {
        typeahead.current.buffer = '';
      }, TYPEAHEAD_TIMEOUT);
      const start = open ? activeIndex + 1 : selectedIndex >= 0 ? selectedIndex + 1 : 0;
      const ordered = [...entries.slice(start), ...entries.slice(0, start)];
      const matchOffset = ordered.findIndex((option) => String(option.label).toLowerCase().startsWith(buffer));
      if (matchOffset >= 0) {
        const matchIndex = (start + matchOffset) % entries.length;
        if (open) setActiveIndex(matchIndex);
        else openAt(matchIndex);
      }
    }
  };

  const activeOption = open && activeIndex >= 0 ? entries[activeIndex] : null;
  const activeDescendant = activeOption ? `${listId}-opt-${activeIndex}` : undefined;

  return (
    <div
      className={`select-menu select-menu--${variant}${open ? ' is-open' : ''}${disabled ? ' is-disabled' : ''}${
        className ? ` ${className}` : ''
      }`}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeDescendant}
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid ? 'true' : undefined}
        disabled={disabled}
        className="select-menu-trigger"
        onClick={() => {
          if (open) close(true);
          else openAt(selectedIndex >= 0 ? selectedIndex : 0);
        }}
        onKeyDown={handleKeyDown}
        onBlur={onBlur}
      >
        {leadingIcon ? (
          <span className="select-menu-leading" aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}
        <span className={`select-menu-value${showingPlaceholder ? ' is-placeholder' : ''}`}>
          {selected ? selected.label : displayPlaceholder}
        </span>
        <ChevronDown size={15} className="select-menu-chevron" aria-hidden="true" />
      </button>
      {name ? <input type="hidden" name={name} value={value ?? ''} /> : null}
      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={popRef}
              id={listId}
              role="listbox"
              aria-label={labelledBy ? undefined : label || 'Options'}
              aria-labelledby={labelledBy || undefined}
              className={`select-menu-pop${placement.above ? ' is-above' : ''}`}
              style={{
                top: `${placement.top}px`,
                left: `${placement.left}px`,
                width: `${placement.width}px`,
                maxHeight: `${placement.maxHeight}px`,
              }}
              onMouseDown={(event) => event.preventDefault()}
            >
              {entries.map((option, index) => {
                const isSelected = index === selectedIndex;
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${option.value}-${index}`}
                    id={`${listId}-opt-${index}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    data-index={index}
                    className={`select-menu-option${isActive ? ' is-active' : ''}${isSelected ? ' is-selected' : ''}${
                      option.placeholder ? ' is-placeholder' : ''
                    }`}
                    onPointerEnter={() => setActiveIndex(index)}
                    onClick={() => selectIndex(index)}
                  >
                    <span className="select-menu-option-label">{option.label}</span>
                    {isSelected ? <Check size={14} className="select-menu-check" aria-hidden="true" /> : null}
                  </button>
                );
              })}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
