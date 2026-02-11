"use client";

import { Bill } from "@/lib/common/CongressAPITypes";
import { Box, Card, Link, Typography } from "@mui/material";
import { useEffect, useState } from 'react';

function IntroducedBillsCard()
{
	const [bills, setBills] = useState<Bill[]>([]);

	const fetchBills = async () => {
		const res = await fetch("/api/introduced");

		if(!res.ok)
		{
			return;
		}

		setBills(await res.json());
	};

	useEffect(() => {
		fetchBills();
	}, []);

	return (
		<Card sx={{height: "800px", width: "400px"}}>
			<Box sx={{textAlign: "center"}}>
				<Typography variant="h6">Bills introduced last legislative day</Typography>
			</Box>
			<Box  sx={{height: "750px", width: "100%", overflowY: "scroll"}}>
				{bills.map(b =>
					<Box
						key={b.number}
						sx={{
							width: "100%",
							border: "1px solid",
							borderRadius: "4px",
							padding: "5px",
							marginBottom: "10px"
						}}
					>
							<Link
								target="_blank"
								href={`https://congress.gov/bill/${b.congress}th-congress/${b.originChamberCode.toLowerCase() == "h" ? "house" : "senate"}-bill/${b.number}`}
								underline="none"
								color="inherit"
							>
								{(b.originChamberCode.toLowerCase() == "h" ? "H.R." : "S.") + b.number + " - " + b.title}
							</Link>
					</Box>
				)}
			</Box>
		</Card>
	)
}

export default function HomePage()
{
	return (
		<Box display="flex" sx={{gap: "20px", padding: "20px"}}>
			<IntroducedBillsCard />
		</Box>
	)
}