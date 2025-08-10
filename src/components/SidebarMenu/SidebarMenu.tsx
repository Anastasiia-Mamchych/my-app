import React, { useState, useEffect, useRef } from "react";
import { FiChevronDown, FiChevronRight, FiX } from "react-icons/fi";
import "./sidebar.css";

type Item = {
  id: string;
  title: string;
  children?: Item[];
};

interface SidebarMenuProps {
  open: boolean;
  onClose: () => void;
  items: Item[];
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ open, onClose, items }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const sidebarRef = useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Закриття при кліку поза меню
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} />
      <aside
        ref={sidebarRef}
        className={`sidebar ${open ? "open" : ""}`}
        aria-hidden={!open}
        aria-label="Sidebar navigation"
      >
        <div className="sidebar-header">
          <h3>Menu</h3>
          <button onClick={onClose} className="close-btn" aria-label="Close menu">
            <FiX size={22} />
          </button>
        </div>
        <nav>
          {items.map((it) => (
            <div key={it.id} className="menu-item">
              <div
                className="menu-title"
                onClick={() => (it.children ? toggle(it.id) : onClose())}
              >
                <span>{it.title}</span>
                {it.children && (
                  <span className="chev">
                    {openIds[it.id] ? <FiChevronDown /> : <FiChevronRight />}
                  </span>
                )}
              </div>

              {it.children && (
                <div
                  className={`submenu ${openIds[it.id] ? "expanded" : ""}`}
                  role="region"
                  aria-expanded={openIds[it.id]}
                >
                  {it.children.map((c) => (
                    <div
                      key={c.id}
                      className="submenu-item"
                      onClick={onClose}
                    >
                      {c.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default SidebarMenu;
