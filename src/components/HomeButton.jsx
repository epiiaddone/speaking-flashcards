import { Link } from "react-router";

export default function HomeButton() {
    return(
        <Link
  to="/"
  className="cursor-pointer inline-block rounded-lg bg-blue-600 px-2 py-0.5 font-medium text-white transition hover:bg-blue-700"
>
  Home
</Link>
    )
}