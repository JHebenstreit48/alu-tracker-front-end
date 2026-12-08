import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { useCloseOnOutsideTap } from "@/hooks/shared/useCloseOnOutsideTap";
import "@/scss/SignupLogin/accountMenu.scss";

interface AccountMenuProps {
  username: string;
  onLogout: () => void;
}

/* Items in the dropdown. Remove a line to drop an item. */
const MENU_LINKS = [
  { label: "Account", to: "/account" },
  { label: "My Progress", to: "/car-tracker" },
  { label: "Favorites", to: "/car-tracker/favorites" },
];

/** Signed-in account button (gold initial + name + ▾) with a dropdown menu. */
export default function AccountMenu({ username, onLogout }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useCloseOnOutsideTap(open, close, ".AccountMenu");

  const name = username.trim() || "Account";
  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className="AccountMenu"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <button
        type="button"
        className="AccountMenu__button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="account-menu"
        aria-label={`Account menu for ${name}`}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <span className="AccountMenu__avatar" aria-hidden="true">
          {initial}
        </span>
        <span className="AccountMenu__name" aria-hidden="true">
          {name}
        </span>
        <span className="AccountMenu__caret" aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div id="account-menu" className="AccountMenu__panel">
          <p className="AccountMenu__who">
            Signed in as
            <strong>{name}</strong>
          </p>

          <ul className="AccountMenu__list">
            {MENU_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="AccountMenu__item" onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="AccountMenu__item AccountMenu__logout"
            onClick={() => {
              close();
              onLogout();
            }}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}