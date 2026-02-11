import { ReactNode } from "react";
import Providers from "./providers";
import { Box, Typography } from "@mui/material";

export default function AppLayout({children}: Readonly<{children: ReactNode}>)
{
	return (
		<html lang="en">
			<head>
				<title>CongressHub</title>
			</head>
			<body>
				<Providers>
					<Box sx={{height: "100px", borderBottom: "1px solid"}}>
						<Box display="flex" sx={{justifyContent: "center"}}>
							<Typography variant="h3">CongressHub</Typography>
						</Box>
					</Box>
					{children}
				</Providers>
			</body>
		</html>
	);
}