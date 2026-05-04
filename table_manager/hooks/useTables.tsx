import { useState } from "react";
import { Table } from "@/types/table";
import { BASIC_TIME, MAIN_TIME, SIDE_TIME } from "@/utils/timeUtils";

const TABLE_COUNT = 42;
const ROWS = 5;

const getTableLabel = (index: number) => {
    const colIndex = Math.floor(index / ROWS);
    const rowNumber = (index % ROWS) + 1;
    const colLetter = String.fromCharCode(65 + colIndex);

    return `${colLetter}${rowNumber}`;
};

export const useTables = () => {
    const [tables, setTables] = useState<Table[]>(
        Array.from({ length: TABLE_COUNT }, (_, i) => ({
            id: i + 1,
            label: getTableLabel(i),
            status: "empty",
            startTime: null,
            endTime: null,
        }))
    );

    const updateTable = (id: number, updater: (table: Table) => Table) => {
        setTables((prev) =>
            prev.map((table) => (table.id === id ? updater(table) : table))
        );
    };

    const seatGuest = (id: number) => {
        updateTable(id, (table) => ({
            ...table,
            status: "seated",
        }));
    };

    const serveFood = (id: number) => {
        const start = Date.now();

        updateTable(id, (table) => ({
            ...table,
            status: "running",
            startTime: start,
            endTime: start + BASIC_TIME,
        }));
    };

    const addMainMenu = (id: number) => {
        updateTable(id, (table) => ({
            ...table,
            status: "running",
            startTime: table.startTime ?? Date.now(),
            endTime: (table.endTime ?? Date.now()) + MAIN_TIME,
        }));
    };

    const addSideMenu = (id: number) => {
        updateTable(id, (table) => ({
            ...table,
            status: "running",
            startTime: table.startTime ?? Date.now(),
            endTime: (table.endTime ?? Date.now()) + SIDE_TIME,
        }));
    };

    const editTime = (id: number, minutes: number) => {
        updateTable(id, (table) => ({
            ...table,
            status: "running",
            startTime: table.startTime ?? Date.now(),
            endTime: Date.now() + minutes * 60 * 1000,
        }));
    };

    const resetTable = (id: number) => {
        updateTable(id, (table) => ({
            ...table,
            status: "empty",
            startTime: null,
            endTime: null,
        }));
    };

    return {
        tables,
        seatGuest,
        serveFood,
        addMainMenu,
        addSideMenu,
        editTime,
        resetTable,
    };
};