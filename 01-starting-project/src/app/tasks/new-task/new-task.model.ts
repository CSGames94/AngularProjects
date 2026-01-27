export class NewTask {
    title: string;
    summary: string;
    date: string

    constructor(title: string, summary: string, date: string) {
        this.title = title;
        this.summary = summary;
        this.date = date;
    }
}