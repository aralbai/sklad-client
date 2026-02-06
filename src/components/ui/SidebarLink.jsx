import Link from "next/link";

export default function SidebarLink({ title, url }) {
  return (
    <li>
      <Link href={url} className="block py-2 px-4 hover:bg-gray-200">
        {title}
      </Link>
    </li>
  );
}
