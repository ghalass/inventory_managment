import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center">
      <main className="flex flex-col gap-3 items-center justify-center">
        <h1 className="text-2xl font-bold">Inventory Management</h1>
        <p className="w-md">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, fuga
          provident sunt est suscipit nulla. veniam quisquam molestiae corporis
          necessitatibus?
        </p>
        <p>
          <Link href="/users" className="">
            Utilisateurs
          </Link>
        </p>
      </main>
    </div>
  );
}
