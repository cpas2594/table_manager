export type TableStatus = "empty" | "seated" | "running";

export interface Table {
    id: number;
    label: string;
    status: TableStatus;
    startTime: number | null;
    endTime: number | null;
}