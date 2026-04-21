import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex gap-6 justify-end">
      <Link href={"/"}>Home</Link>
      <Link href={"/register"}>Register</Link>
      <Link href={"/login"}>Login</Link>
      <Link href={"/dashboard"}>Dashboard</Link>
    </div>
  );
};

export default Navbar;
