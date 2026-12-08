import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IconButton } from '../components/controls/IconButton.jsx';
import { NavBar } from '../components/navigation/NavBar.jsx';

/**
 * Shared responsive application shell layout built on design.md CSS primitives.
 * Receives navigation data, slots, and page content via props without business logic.
 *
 * @param {Object} props
 * @param {string} [props.brandTitle]
 * @param {React.ReactNode|React.ComponentType} [props.brandIcon]
 * @param {Array<{ to: string, label: string, icon?: React.ReactNode|React.ComponentType }>} [props.navItems=[]]
 * @param {string} [props.activePath='']
 * @param {{ name?: string, email?: string }|null} [props.user=null]
 * @param {string|null} [props.role=null]
 * @param {() => void} [props.onLogout]
 * @param {boolean} [props.showNavigation=true]
 * @param {React.ReactNode} [props.rightPanel]
 * @param {React.ReactNode} [props.children]
 */
export function AppLayout({
  brandTitle,
  brandIcon,
  navItems = [],
  activePath = '',
  user = null,
  role = null,
  onLogout,
  showNavigation = true,
  rightPanel = null,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navNode = showNavigation ? (
    <NavBar
      brandTitle={brandTitle}
      brandIcon={brandIcon}
      items={navItems}
      activePath={activePath}
      user={user}
      role={role}
      onLogout={onLogout}
      onNavigate={() => setMobileMenuOpen(false)}
    />
  ) : null;

  return (
    <div className="app-viewport">
      <div className="app-shell">
        {showNavigation && (
          <aside className="panel-left" aria-label="Sidebar">
            {navNode}
          </aside>
        )}

        <main className="workspace-center">
          {showNavigation && (
            <div className="flex md:hidden items-center justify-between px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface-main)]">
              <span className="ui-title truncate">{brandTitle}</span>
              <IconButton
                icon={Menu}
                ariaLabel="Open navigation menu"
                onClick={() => setMobileMenuOpen(true)}
              />
            </div>
          )}

          <div className="workspace-stage panel-scroll !items-stretch !justify-start">
            <div className="w-full max-w-4xl mx-auto">{children}</div>
          </div>
        </main>

        {rightPanel && (
          <aside className="panel-right panel-scroll" aria-label="Details">
            {rightPanel}
          </aside>
        )}

        {showNavigation && mobileMenuOpen && (
          <>
            <div
              className="drawer-backdrop anim-fade-in md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="panel-drawer-left anim-drawer-left md:hidden flex flex-col">
              <div className="flex items-center justify-end mb-2">
                <IconButton
                  icon={X}
                  size="sm"
                  ariaLabel="Close navigation menu"
                  onClick={() => setMobileMenuOpen(false)}
                />
              </div>
              <div className="flex-1 min-h-0">{navNode}</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AppLayout;
