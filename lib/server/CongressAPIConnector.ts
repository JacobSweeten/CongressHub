import { writeFileSync } from "node:fs";
import { Bill, BillAction, Congress } from "../common/CongressAPITypes";

export default class CongressAPIConnector {
	static fetchWrapper = async (endpoint: string, queryParams?: {[x: string]: string | number}) => {
		if(!process.env.CONGRESS_API_KEY)
		{
			throw new Error("No API key provided.");
		}

		let additionalQueryParams = "";

		if(queryParams)
		{
			for(let i in queryParams)
			{
				additionalQueryParams += `&${encodeURIComponent(i)}=${encodeURIComponent(queryParams[i].toString())}`;
			}
		}

		const url = `https://api.congress.gov/v3/${endpoint}?format=json&api_key=${encodeURIComponent(process.env.CONGRESS_API_KEY)}${additionalQueryParams}`;

		const res = await fetch(
			url,
			{
				headers: {
					Accept: "application/json"
				}
			}
		);

		if(!res.ok)
		{
			throw new Error(`Failed to fetch from congress API "${url}". Got status ${res.status}`);
		}

		return await res.json();
	};

	static fetchBillActions = async (congress: number, type: string, bill: number) => {
		const actions = await CongressAPIConnector.fetchWrapper(`bill/${congress.toString()}/${type}/${bill.toString()}/actions`);
		return actions;
	};

	static fetchIntroducedBills = async () => {
		const currentCongressNumber = await this.getCurrentCongressNumber();
		let bills : Bill[] = [];

		// Fetch number of pages
		const firstFetch = await CongressAPIConnector.fetchWrapper(`bill/${currentCongressNumber}`, {limit: 1});
		const lastPage = Math.floor(firstFetch.pagination.count / 250);
		let lastActionDate : Date | undefined;

		// Start with the last page and work backwards
		let data : Bill[] = [];
		let idx = 0;
		do
		{
			let cont = true;
			data = (await CongressAPIConnector.fetchWrapper(`bill/${currentCongressNumber}`, {limit: 250, offset: (lastPage - idx) * 250})).bills;
			data = data.toSorted((a, b) => 
				new Date(a.latestAction.actionDate) < new Date(b.latestAction.actionDate) ? 1 : -1
			);

			writeFileSync("test.json", JSON.stringify(data, undefined, "\t"));
			for(let i = 0; i < data.length; i++)
			{
				const bill = data[i];
				const actions : BillAction[] = (await CongressAPIConnector.fetchBillActions(bill.congress, bill.type.toLowerCase(), parseInt(bill.number))).actions;

				for(const a of actions)
				{
					if(!lastActionDate)
					{
						lastActionDate = new Date(a.actionDate);
					}

					if(a.type.toLowerCase() == "introreferral" && new Date(a.actionDate) < lastActionDate)
					{
						// We have reached a bill introduced a previous day, so we stop here.
						cont = false;
						// Remove entries with earlier introduction actions
						data = data.slice(0, i);
						break;
					}
				}

				if(!cont)
				{
					break;
				}
			}

			bills = bills.concat(data);

			if(!cont)
			{
				break;
			}
			
			// Set a request limit
			if(idx > 10)
			{
				break;
			}
			idx++;
		} while(data.length != 0);
		return bills;
	};

	static getCurrentCongress : () => Promise<Congress> = async () => {
		const res : Congress = (await CongressAPIConnector.fetchWrapper("congress/current")).congress;
		return res;
	};

	static getCurrentCongressNumber : () => Promise<string> = async () => {
		const res = await CongressAPIConnector.getCurrentCongress();
		return res.number.toString();
	};
};