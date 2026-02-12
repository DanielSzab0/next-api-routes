import { NextResponse } from "next/server";

const animals = [
  { id: 1, name: "Dog" },
  { id: 2, name: "Cat" },
  { id: 3, name: "Horse" },
  { id: 4, name: "Hamster" },
  { id: 5, name: "Fish" },
];

export function GET() {
  return NextResponse.json(animals);
}
