"use client";

import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import { ReactNode } from "react";

const theme = createTheme({
	palette: {
		mode: "dark"
	},
	components: {
		MuiCard: {
			styleOverrides: {
				root: {
					padding: "10px"
				}
			}
		}
	}
});

export default function Providers({children}: {children: ReactNode})
{
	return (
		<AppRouterCacheProvider>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				{children}
			</ThemeProvider>
		</AppRouterCacheProvider>
	);
}