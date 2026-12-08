import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { Avatar } from '../display/Avatar.jsx';
import { Badge } from '../display/Badge.jsx';
import { Divider } from '../display/Divider.jsx';
import { Button } from '../controls/Button.jsx';

function renderNavIcon(icon) {
  if (!icon) return null;
  if (React.isValidElement(icon)) return icon;
  const IconComponent = icon;
  return <IconComponent className="ui-icon ui-icon-sm" aria-hidden="true" />;
}

/**
 * Shared navigation component rendered via React Router Links.
 * Accepts role-filtered navigation items and user metadata strictly via props.
 *
 * @param {Object} props
 * @param {string} [props.brandTitle]
 * @param {React.ReactNode|React.ComponentType} [props.brandIcon]
 * @param {Array<{ to: string, label: string, icon?: React.ReactNode|React.ComponentType }>} [props.items=[]]
 * @param {string} [props.activePath='']
 * @param {{ name?: string, email?: string }|null} [props.user=null]
 * @param {string|null} [props.role=null]
 * @param {() => void} [props.onLogout]
 * @param {() => void} [props.onNavigate]
 * @param {string} [props.className='']
 */
export function NavBar({
  brandTitle,
  brandIcon,
  items = [],
  activePath = '',
  user = null,
  role = null,
  onLogout,
  onNavigate,
  className = '',
}) {
  return (
    <nav
      aria-label="Primary navigation"
      className={`flex flex-col h-full ${className}`.trim()}
    >
      {brandTitle && (
        <div className="panel-header pb-3 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex items-center justify-center w-8 h-8 rounded-[var(--radius-control)] bg-[var(--color-surface-main)] border border-[var(--color-border)] shadow-[var(--shadow-neu-raised-sm)] shrink-0">
              {renderNavIcon(brandIcon)}
            </span>
            <div className="flex flex-col min-w-0">
              <span className="ui-title truncate">{brandTitle}</span>
              <span className="text-[10px] text-[var(--color-text-secondary)] truncate">
                Clinic Workspace
              </span>
            </div>
          </div>
          {role && <Badge label={role} size="sm" variant="neutral" />}
        </div>
      )}

      <div className="panel-body panel-scroll">
        {items.map((item) => {
          const isActive = activePath === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              data-active={isActive ? 'true' : undefined}
              className={`ui-nav-row no-underline ${isActive ? 'ui-nav-row-active' : ''}`.trim()}
            >
              {renderNavIcon(item.icon)}
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {(user || onLogout) && (
        <div className="panel-footer">
          {user && (
            <div className="flex items-center gap-2 px-1 py-1 min-w-0">
              <Avatar
                fallbackText={user.name || user.email}
                size="sm"
              />
              <div className="flex flex-col min-w-0">
                {user.name && (
                  <span className="text-[12px] font-medium text-[var(--color-text-primary)] truncate">
                    {user.name}
                  </span>
                )}
                {user.email && (
                  <span className="ui-caption truncate">{user.email}</span>
                )}
              </div>
            </div>
          )}
          {user && onLogout && <Divider className="my-1" />}
          {onLogout && (
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={LogOut}
              onClick={onLogout}
              className="w-full justify-start"
            >
              Logout
            </Button>
          )}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
