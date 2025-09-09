"use client";
import Link from "next/link";

interface MenuItemProps {
  texto: string;
  href: string;
  icone?: any;
}

export default function MenuItem(props: MenuItemProps) {
  return (
    <div className="flex items-center gap-2 hover:bg-zinc-700 p-2">
      <props.icone size={22} stroke={1.5} />
      <Link href={props.href} className="text-sm">{props.texto}</Link>
    </div>
  );
}
