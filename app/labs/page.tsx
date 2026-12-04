import Link from "next/link";

export default function Labs() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2>Yu Chen</h2>
      <div className="flex flex-col items-start gap-1">
        <a
          id="wd-github"
          className="text-blue-700 underline"
          href="https://github.com/MatthewC144/webdev-client"
        >
          GitHub Repository
        </a>
        <a
          className="text-blue-700 underline"
          href="https://github.com/MatthewC144/webdev-server"
        >
          Node Server GitHub Repository
        </a>
        <a className="text-blue-700 underline" href={HTTP_SERVER}>
          Node Server
        </a>
      </div>

      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: Cascading Style Sheets</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link id="wd-lab4-link" href="/labs/lab4">Lab 4: New Lab</Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5: Express REST APIs</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6: MongoDB and Mongoose</Link>
        </li>
        <li>
          <Link href="/">Kambaz</Link>
        </li>
      </ul>
    </div>
  );
}
