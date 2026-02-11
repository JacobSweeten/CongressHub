export type BillAction = {
	actionDate: string;
	text: string;
	actionCode: string;
	type: string;
};

export type Bill = {
	congress: number;
	latestAction: BillAction;
	number: string,
	originChamber: string,
	originChamberCode: string,
	title: string,
	type: string,
	updateDate: string,
	updateDateIncludingText: string,
	url: string
}

export type Session = {
	chamber: string;
	number: number;
	startDate: string;
	endDate: string;
};

export type Congress = {
	endYear: string;
	name: string;
	number: number;
	sessions: Session[];
	updateDate: string;
	startYear: string;
	url: string;
};