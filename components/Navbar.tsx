import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-700 p-2 flex justify-between items-center">
            <Link href="/" className="text-white text-xl font-bold">Home</Link>
            <Link href="/add-topic" className="px-2 py-1 bg-white font-medium text-black rounded">Add Topic</Link>
        </nav>
    )
}