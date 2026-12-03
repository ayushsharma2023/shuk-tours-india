import Link from "next/link";
import { FaHome, FaChevronRight } from "react-icons/fa";

export default function Breadcrumb({ items = [] }) {
  // Always include Home as the first item
  const breadcrumbItems = [
    { label: "Home", href: "/", icon: FaHome },
    ...items,
  ];

  return (
    <nav
      className="flex items-center  text-[12px] text-gray-600 "
      aria-label="Breadcrumb"
    >
      {breadcrumbItems.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && (
            <FaChevronRight className="w-3 h-3 mx-2 text-gray-400" />
          )}
          {index === breadcrumbItems.length - 1 ? (
            // Last item (current page) - not clickable
            <span className="flex items-center text-orange-600 font-medium">
              {item.icon && <item.icon className="w-4 h-4 mr-1" />}
              {item.label}
            </span>
          ) : (
            // Previous items - clickable
            <Link
              href={item.href}
              className="flex items-center hover:text-orange-600 transition-colors duration-200"
            >
              {item.icon && <item.icon className="w-4 h-4 mr-1" />}
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
