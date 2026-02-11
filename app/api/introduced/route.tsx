import { NextResponse } from "next/server";
import CongressAPIConnector from "@/lib/server/CongressAPIConnector";

export async function GET()
{
	return NextResponse.json(await CongressAPIConnector.fetchIntroducedBills(), {
		status: 200
	});
}