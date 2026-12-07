import { NextResponse } from "next/server";

const POST = async () => {
  return NextResponse.json(
    { error: "Password authentication is disabled" },
    { status: 410 },
  );
};

export { POST };
