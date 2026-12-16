import React from 'react';

export type NavTab = 'home' | 'create' | 'settings';

export interface NavLinkLikeProps {
    to: string;
    end?: boolean;
    className?: string | ((props: { isActive: boolean }) => string);
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    children?: React.ReactNode;
}

export interface BottomNavbarProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
    activeTab?: NavTab;
    onSelect?: (tab: NavTab) => void;
    onCreate?: () => void;
    homeTo?: string;
    settingsTo?: string;
    linkComponent?: React.ComponentType<NavLinkLikeProps>;
    homeLabel?: string;
    createLabel?: string;
    settingsLabel?: string;
    homeIcon?: React.ReactNode;
    createIcon?: React.ReactNode;
    settingsIcon?: React.ReactNode;
    disabled?: boolean;
}

const HomeIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
);

const PlusIcon = ({ className = 'h-6 w-6' }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M12 5v14" />
        <path d="M5 12h14" />
    </svg>
);

const SettingsIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export const BottomNavbar = React.forwardRef<HTMLElement, BottomNavbarProps>(
    (
        {
            activeTab = 'home',
            onSelect,
            onCreate,
            homeTo,
            settingsTo,
            linkComponent: LinkComp,
            homeLabel = 'Home',
            createLabel = 'Create',
            settingsLabel = 'Settings',
            homeIcon,
            createIcon,
            settingsIcon,
            disabled = false,
            className = '',
            ...props
        },
        ref
    ) => {
        const getTabClasses = (isActive: boolean) =>
            [
                'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors select-none',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset',
                isActive
                    ? 'text-blue-600'
                    : 'text-slate-500 hover:text-slate-800 active:text-slate-900',
                disabled ? 'pointer-events-none opacity-50' : 'cursor-pointer',
            ].join(' ');

        const renderRouteTab = (
            tab: 'home' | 'settings',
            to: string | undefined,
            label: string,
            icon: React.ReactNode
        ) => {
            if (to && LinkComp) {
                return (
                    <LinkComp
                        to={to}
                        end={tab === 'home'}
                        onClick={(event) => {
                            if (disabled) {
                                event.preventDefault();
                                return;
                            }
                            onSelect?.(tab);
                        }}
                        className={({ isActive }) => getTabClasses(isActive)}
                    >
                        {icon}
                        <span>{label}</span>
                    </LinkComp>
                );
            }

            const isActive = activeTab === tab;

            return (
                <button
                    type="button"
                    disabled={disabled}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                        if (disabled) return;
                        onSelect?.(tab);
                    }}
                    className={getTabClasses(isActive)}
                >
                    {icon}
                    <span>{label}</span>
                </button>
            );
        };

        const handleCreateClick = () => {
            if (disabled) return;
            onSelect?.('create');
            onCreate?.();
        };

        return (
            <nav
                ref={ref}
                aria-label="Mobile navigation"
                className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 pb-[env(safe-area-inset-bottom)] md:hidden ${className}`}
                {...props}
            >
                <div className="mx-auto flex h-16 max-w-md items-center justify-between px-4">
                    {renderRouteTab('home', homeTo, homeLabel, homeIcon ?? <HomeIcon />)}

                    <div className="flex flex-1 flex-col items-center justify-center">
                        <button
                            type="button"
                            disabled={disabled}
                            aria-label={createLabel}
                            aria-current={activeTab === 'create' ? 'page' : undefined}
                            onClick={handleCreateClick}
                            className={[
                                '-mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/25 transition-all',
                                'hover:bg-blue-700 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
                                disabled ? 'pointer-events-none opacity-50' : 'cursor-pointer',
                            ].join(' ')}
                        >
                            {createIcon ?? <PlusIcon />}
                        </button>
                        <span
                            className={`mt-1 text-[11px] font-medium ${activeTab === 'create' ? 'text-blue-600' : 'text-slate-500'
                                }`}
                        >
                            {createLabel}
                        </span>
                    </div>

                    {renderRouteTab(
                        'settings',
                        settingsTo,
                        settingsLabel,
                        settingsIcon ?? <SettingsIcon />
                    )}
                </div>
            </nav>
        );
    }
);

BottomNavbar.displayName = 'BottomNavbar';

export default BottomNavbar;