import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react';

type DropdownAlign = 'left' | 'right';

interface DropdownContextValue {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    triggerId: string;
    menuId: string;
    triggerRef: React.RefObject<HTMLButtonElement | null>;
    menuRef: React.RefObject<HTMLDivElement | null>;
    align: DropdownAlign;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdown() {
    const ctx = useContext(DropdownContext);
    if (!ctx) {
        throw new Error('Dropdown compound components must be used within <Dropdown>.');
    }
    return ctx;
}

export interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    align?: DropdownAlign;
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
    (
        {
            children,
            align = 'left',
            defaultOpen = false,
            open: controlledOpen,
            onOpenChange,
            className = '',
            ...props
        },
        ref
    ) => {
        const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
        const isControlled = controlledOpen !== undefined;
        const open = isControlled ? controlledOpen : uncontrolledOpen;

        const triggerId = useId();
        const menuId = useId();
        const containerRef = useRef<HTMLDivElement | null>(null);
        const triggerRef = useRef<HTMLButtonElement | null>(null);
        const menuRef = useRef<HTMLDivElement | null>(null);

        const setOpen = useCallback(
            (next: boolean | ((prev: boolean) => boolean)) => {
                const resolved = typeof next === 'function' ? next(open) : next;
                if (!isControlled) {
                    setUncontrolledOpen(resolved);
                }
                onOpenChange?.(resolved);
            },
            [isControlled, onOpenChange, open]
        );

        useEffect(() => {
            if (!open) return;

            const handleOutsideClick = (event: MouseEvent) => {
                const target = event.target as Node;
                if (
                    !containerRef.current?.contains(target) &&
                    !menuRef.current?.contains(target)
                ) {
                    setOpen(false);
                }
            };

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    setOpen(false);
                    triggerRef.current?.focus();
                }
            };

            document.addEventListener('mousedown', handleOutsideClick);
            document.addEventListener('keydown', handleKeyDown);
            return () => {
                document.removeEventListener('mousedown', handleOutsideClick);
                document.removeEventListener('keydown', handleKeyDown);
            };
        }, [open, setOpen]);

        const setRefs = useCallback(
            (node: HTMLDivElement | null) => {
                containerRef.current = node;
                if (typeof ref === 'function') {
                    ref(node);
                } else if (ref) {
                    (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
                }
            },
            [ref]
        );

        return (
            <DropdownContext.Provider
                value={{ open, setOpen, triggerId, menuId, triggerRef, menuRef, align }}
            >
                <div
                    ref={setRefs}
                    className={`relative inline-block text-left ${className}`}
                    {...props}
                >
                    {children}
                </div>
            </DropdownContext.Provider>
        );
    }
);

Dropdown.displayName = 'Dropdown';

export interface DropdownTriggerProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
}

export const DropdownTrigger = React.forwardRef<
    HTMLButtonElement,
    DropdownTriggerProps
>(({ children, className = '', onClick, type = 'button', ...props }, ref) => {
    const { open, setOpen, triggerId, menuId, triggerRef } = useDropdown();

    const setTriggerRefs = useCallback(
        (node: HTMLButtonElement | null) => {
            triggerRef.current = node;
            if (typeof ref === 'function') {
                ref(node);
            } else if (ref) {
                (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
            }
        },
        [ref, triggerRef]
    );

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
            setOpen((prev) => !prev);
        }
    };

    return (
        <button
            ref={setTriggerRefs}
            id={triggerId}
            type={type}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={open ? menuId : undefined}
            onClick={handleClick}
            className={`inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${className}`}
            {...props}
        >
            {children}
            <svg
                className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${open ? 'rotate-180' : ''
                    }`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
            >
                <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                />
            </svg>
        </button>
    );
});

DropdownTrigger.displayName = 'DropdownTrigger';

export interface DropdownMenuProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
}

export const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps>(
    ({ children, className = '', onKeyDown, ...props }, ref) => {
        const { open, menuId, triggerId, menuRef, align } = useDropdown();

        const setMenuRefs = useCallback(
            (node: HTMLDivElement | null) => {
                menuRef.current = node;
                if (typeof ref === 'function') {
                    ref(node);
                } else if (ref) {
                    (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
                }
            },
            [ref, menuRef]
        );

        const getEnabledItems = () => {
            const root = menuRef.current;
            if (!root) return [];
            return Array.from(
                root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')
            );
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;

            const items = getEnabledItems();
            if (!items.length) return;

            const currentIndex = items.findIndex(
                (el) => el === document.activeElement
            );

            if (event.key === 'ArrowDown') {
                event.preventDefault();
                const nextIndex =
                    currentIndex < items.length - 1 ? currentIndex + 1 : 0;
                items[nextIndex]?.focus();
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                const prevIndex =
                    currentIndex > 0 ? currentIndex - 1 : items.length - 1;
                items[prevIndex]?.focus();
            } else if (event.key === 'Home') {
                event.preventDefault();
                items[0]?.focus();
            } else if (event.key === 'End') {
                event.preventDefault();
                items[items.length - 1]?.focus();
            }
        };

        if (!open) return null;

        return (
            <div
                ref={setMenuRefs}
                id={menuId}
                role="menu"
                aria-labelledby={triggerId}
                tabIndex={-1}
                onKeyDown={handleKeyDown}
                className={`absolute z-50 mt-2 min-w-48 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg focus:outline-none ${align === 'right' ? 'right-0' : 'left-0'
                    } ${className}`}
                {...props}
            >
                {children}
            </div>
        );
    }
);

DropdownMenu.displayName = 'DropdownMenu';

export interface DropdownItemProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
    icon?: React.ReactNode;
    danger?: boolean;
    closeOnSelect?: boolean;
}

export const DropdownItem = React.forwardRef<
    HTMLButtonElement,
    DropdownItemProps
>(
    (
        {
            children,
            icon,
            danger = false,
            closeOnSelect = true,
            disabled = false,
            className = '',
            onClick,
            type = 'button',
            ...props
        },
        ref
    ) => {
        const { setOpen } = useDropdown();

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
            if (disabled) return;
            onClick?.(event);
            if (!event.defaultPrevented && closeOnSelect) {
                setOpen(false);
            }
        };

        return (
            <button
                ref={ref}
                type={type}
                role="menuitem"
                disabled={disabled}
                onClick={handleClick}
                className={`flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm transition-colors focus:outline-none focus-visible:bg-slate-100 disabled:opacity-45 disabled:pointer-events-none ${danger
                        ? 'text-red-600 hover:bg-red-50 active:bg-red-100 focus-visible:bg-red-50'
                        : 'text-slate-700 hover:bg-slate-100 active:bg-slate-200/70'
                    } ${className}`}
                {...props}
            >
                {icon && <span className="inline-flex h-4 w-4 shrink-0">{icon}</span>}
                <span className="flex-1 truncate">{children}</span>
            </button>
        );
    }
);

DropdownItem.displayName = 'DropdownItem';

export const DropdownDivider = React.forwardRef<
    HTMLHRElement,
    React.HTMLAttributes<HTMLHRElement>
>(({ className = '', ...props }, ref) => (
    <hr
        ref={ref}
        role="separator"
        className={`my-1.5 border-slate-100 ${className}`}
        {...props}
    />
));

DropdownDivider.displayName = 'DropdownDivider';

export default Dropdown;