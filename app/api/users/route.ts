import { NextRequest, NextResponse } from "next/server";

const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Doe" },
  { id: 3, name: "Bob Smith" },
  { id: 4, name: "Alice Johnson" },
  { id: 5, name: "Michael Brown" },
];

export function GET() {
  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const newUser = {
    id: Date.now(),
    name: body.name,
  };

  users.push(newUser);

  return NextResponse.json(users);
}
