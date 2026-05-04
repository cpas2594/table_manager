import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import TableCard from "@/components/TableCard";
import TableModal from "@/components/TableModal";
import { useTables } from "@/hooks/useTables";
import { Table } from "@/types/table";

const ROWS = 5;

export default function HomeScreen() {
    const {
        tables,
        seatGuest,
        serveFood,
        addMainMenu,
        addSideMenu,
        editTime,
        resetTable,
    } = useTables();

    const [now, setNow] = useState(Date.now());
    const [selectedTable, setSelectedTable] = useState<Table | null>(null);

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const currentSelectedTable =
        tables.find((table) => table.id === selectedTable?.id) ?? null;

    const cols = Math.ceil(tables.length / ROWS);

    const grid = Array.from({ length: ROWS }, (_, row) =>
        Array.from({ length: cols }, (_, col) => {
            const index = col * ROWS + row;
            return tables[index] ?? null;
        })
    );

    return (
        <View style={styles.container}>
            <View style={styles.inner}>
                <View style={styles.header}>
                    <Text style={styles.title}>주점 테이블 관리</Text>
                    <Text style={styles.subtitle}>
                        테이블에서 바로 조작하거나, 카드를 눌러 상세 관리하세요
                    </Text>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    <View style={styles.gridContainer}>
                        {grid.map((row, rowIndex) => (
                            <View key={rowIndex} style={styles.row}>
                                {row.map((table, colIndex) =>
                                    table ? (
                                        <TableCard
                                            key={table.id}
                                            table={table}
                                            now={now}
                                            onPress={() => setSelectedTable(table)}
                                            onSeat={seatGuest}
                                            onServeFood={serveFood}
                                            onAddMain={addMainMenu}
                                            onAddSide={addSideMenu}
                                        />
                                    ) : (
                                        <View key={`empty-${rowIndex}-${colIndex}`} style={styles.emptySlot} />
                                    )
                                )}
                            </View>
                        ))}
                    </View>
                </ScrollView>

                <TableModal
                    table={currentSelectedTable}
                    now={now}
                    onClose={() => setSelectedTable(null)}
                    onSeat={seatGuest}
                    onServeFood={serveFood}
                    onAddMain={addMainMenu}
                    onAddSide={addSideMenu}
                    onEditTime={editTime}
                    onReset={resetTable}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8fafc",
        alignItems: "center",
    },
    inner: {
        width: "100%",
        maxWidth: 1280,
        padding: 20,
    },
    header: {
        marginBottom: 24,
    },
    title: {
        color: "#111827",
        fontSize: 26,
        fontWeight: "800",
        textAlign: "center",
        letterSpacing: -0.5,
    },
    subtitle: {
        color: "#64748b",
        fontSize: 14,
        textAlign: "center",
        marginTop: 6,
        fontWeight: "500",
    },
    scrollContent: {
        paddingBottom: 40,
    },
    gridContainer: {
        flexDirection: "column",
        gap: 14,
        alignItems: "flex-start",
    },
    row: {
        flexDirection: "row",
        gap: 14,
        justifyContent: "flex-start",
    },
    emptySlot: {
        width: 108,
        height: 110,
    },
});