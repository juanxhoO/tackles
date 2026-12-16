import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Bell, CheckCheck, Trash2, X } from 'lucide-react';

export interface NotificationItemData {
    id: string;
    title: string;
    description?: string;
    timestamp?: string;
    read?: boolean;
}

export interface NotificationsProps
    extends React.HTMLAttributes<HTMLDivElement> {
    notifications: NotificationItemData[];
    onMarkAsRead?: (id: string) => void;
    onMarkAllAsRead?: () => void;
    onClearAll?: () => void;
    onDismiss?: (id: string) => void;
    maxBadgeCount?: number;
    emptyText?: string;
    title?: string;
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export const Notifications = React.forwardRef<HTMLDivElement, NotificationsProps>(
    (
        {
            notifications,
            onMarkAsRead,
            onMarkAllAsRead,
            onClearAll,
            onDismiss,
            maxBadgeCount = 99,
            emptyText = 'No notifications yet.',
            title = 'Notifications',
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
        const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

        const panelId = useId();
        const containerRef = useRef<HTMLDivElement | null>(null);

        const unreadCount = notifications.filter((n) => !n.read).length;
        const formattedBadge =
            unreadCount > maxBadgeCount ? `${maxBadgeCount}+` : String(unreadCount);

        const setOpen = useCallback(
            (next: boolean | ((prev: boolean) => boolean)) => {
                const resolved = typeof next === 'function' ? next(isOpen) : next;
                if (!isControlled) {
                    setUncontrolledOpen(resolved);
                }
                onOpenChange?.(resolved);
            },
            [isControlled, isOpen, onOpenChange]
        );

        useEffect(() => {
            if (!isOpen) return;

            const handleOutsideClick = (event: MouseEvent) => {
                if (!containerRef.current?.contains(event.target as Node)) {
                    setOpen(false);
                }
            };

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === 'Escape') {
                    setOpen(false);
                }
            };

            document.addEventListener('mousedown', handleOutsideClick);
            document.addEventListener('keydown', handleKeyDown);
            return () => {
                document.removeEventListener('mousedown', handleOutsideClick);
                document.removeEventListener('keydown', handleKeyDown);
            };
        }, [isOpen, setOpen]);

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
            <div
                ref={setRefs}
                className={`relative inline-block text-left ${className}`}
                {...props}
            >
                {/* Trigger button with unread count badge */}
                <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label={
                        unreadCount > 0
                            ? `${title}, ${unreadCount} unread`
                            : `${title}, no unread notifications`
                    }
                    onClick={() => setOpen((prev) => !prev)}
                    className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                    <Bell className="h-5 w-5" aria-hidden="true" />
                    {unreadCount > 0 && (
                        <span
                            data-testid="notification-badge"
                            className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 font-mono text-[11px] font-semibold text-white tabular-nums"
                        >
                            {formattedBadge}
                        </span>
                    )}
                </button>

                {/* Notifications list panel */}
                {isOpen && (
                    <div
                        id={panelId}
                        role="region"
                        aria-label={title}
                        className="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
                    >
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
                            <div className="flex items-center gap-2">
                                <h2 className="text-sm font-semibold text-slate-900">
                                    {title}
                                </h2>
                                {unreadCount > 0 && (
                                    <span className="rounded-full bg-blue-50 px-2 py-0.5 font-mono text-xs font-medium text-blue-700 tabular-nums">
                                        {unreadCount} new
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-1">
                                {onMarkAllAsRead && unreadCount > 0 && (
                                    <button
                                        type="button"
                                        onClick={onMarkAllAsRead}
                                        title="Mark all as read"
                                        className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                    >
                                        <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Read all</span>
                                    </button>
                                )}

                                {onClearAll && notifications.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={onClearAll}
                                        title="Clear all"
                                        className="inline-flex cursor-pointer items-center rounded-md p-1 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {notifications.length === 0 ? (
                            <div className="px-4 py-8 text-center text-sm text-slate-500">
                                {emptyText}
                            </div>
                        ) : (
                            <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                                {notifications.map((item) => {
                                    const isUnread = !item.read;
                                    return (
                                        <li
                                            key={item.id}
                                            className={`group flex items-start justify-between gap-3 px-4 py-3 transition-colors ${isUnread
                                                    ? 'bg-blue-50/40 hover:bg-blue-50/70'
                                                    : 'bg-white hover:bg-slate-50'
                                                }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => onMarkAsRead?.(item.id)}
                                                className="min-w-0 flex-1 cursor-pointer text-left focus:outline-none"
                                            >
                                                <div className="flex items-start gap-2">
                                                    {isUnread && (
                                                        <span
                                                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600"
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                    <div className="min-w-0 flex-1">
                                                        <p
                                                            className={`text-sm ${isUnread
                                                                    ? 'font-semibold text-slate-900'
                                                                    : 'font-medium text-slate-700'
                                                                }`}
                                                        >
                                                            {item.title}
                                                        </p>
                                                        {item.description && (
                                                            <p className="mt-0.5 text-xs text-slate-500">
                                                                {item.description}
                                                            </p>
                                                        )}
                                                        {item.timestamp && (
                                                            <p className="mt-1 font-mono text-[11px] text-slate-400">
                                                                {item.timestamp}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </button>

                                            {onDismiss && (
                                                <button
                                                    type="button"
                                                    onClick={() => onDismiss(item.id)}
                                                    aria-label={`Dismiss ${item.title}`}
                                                    className="shrink-0 cursor-pointer rounded-md p-1 text-slate-400 opacity-80 transition-opacity hover:bg-slate-100 hover:text-slate-700 group-hover:opacity-100"
                                                >
                                                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                                                </button>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                )}
            </div>
        );
    }
);

Notifications.displayName = 'Notifications';

export default Notifications;