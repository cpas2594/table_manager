import { Pressable, StyleSheet, Text, View } from "react-native";
import { Table } from "@/types/table";
import { formatRemainingTime } from "@/utils/timeUtils";

interface Props {
    table: Table;
    now: number;
    onPress: () => void;
    onSeat: (id: number) => void;
    onServeFood: (id: number) => void;
    onAddMain: (id: number) => void;
    onAddSide: (id: number) => void;
}

export default function TableCard({
    table,
    now,
    onPress,
    onSeat,
    onServeFood,
    onAddMain,
    onAddSide,
}: Props) {
    const remainingMs = table.endTime ? table.endTime - now : null;

    const isExpired = remainingMs !== null && remainingMs <= 0;
    const isWarning =
        remainingMs !== null && remainingMs > 0 && remainingMs <= 5 * 60 * 1000;

    const getStatusText = () => {
        if (isExpired) return "종료";
        if (isWarning) return "임박";
        if (table.status === "empty") return "빈";
        if (table.status === "seated") return "착석";
        return "이용";
    };

    return (
        <Pressable
            style={[
                styles.card,
                table.status === "empty" && styles.empty,
                table.status === "seated" && styles.seated,
                table.status === "running" && styles.running,
                isExpired && styles.expired,
                isWarning && styles.warning, // ⭐ 5분 이하 색 변경
            ]}
            onPress={onPress}
        >
            <View style={styles.topRow}>
                {/* ⭐ 가벼운 폰트 */}
                <Text style={styles.tableNo}>{table.label}</Text>

                <Text
                    style={[
                        styles.badge,
                        table.status === "empty" && styles.emptyBadge,
                        table.status === "seated" && styles.seatedBadge,
                        table.status === "running" && styles.runningBadge,
                        isExpired && styles.expiredBadge,
                        isWarning && styles.warningBadge,
                    ]}
                >
                    {getStatusText()}
                </Text>
            </View>

            <Text style={[styles.time, isExpired && styles.expiredTime]}>
                {formatRemainingTime(table.endTime, now)}
            </Text>

            <View style={styles.quickArea}>
                {table.status === "empty" ? (
                    <Pressable
                        style={styles.quickButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            onSeat(table.id);
                        }}
                    >
                        <Text style={styles.quickText}>착석</Text>
                    </Pressable>
                ) : table.status === "seated" ? (
                    <Pressable
                        style={styles.quickButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            onServeFood(table.id);
                        }}
                    >
                        <Text style={styles.quickText}>음식</Text>
                    </Pressable>
                ) : (
                    <>
                        <Pressable
                            style={styles.smallQuickButton}
                            onPress={(e) => {
                                e.stopPropagation();
                                onAddMain(table.id);
                            }}
                        >
                            <Text style={styles.quickText}>+1h</Text>
                        </Pressable>

                        <Pressable
                            style={styles.smallQuickButton}
                            onPress={(e) => {
                                e.stopPropagation();
                                onAddSide(table.id);
                            }}
                        >
                            <Text style={styles.quickText}>+30m</Text>
                        </Pressable>
                    </>
                )}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 108,
        height: 110,
        backgroundColor: "#ffffff",
        borderRadius: 18,
        padding: 12,
        borderWidth: 1,
        borderColor: "#e5e7eb",
    },

    empty: {
        backgroundColor: "#ffffff",
    },

    seated: {
        borderColor: "#fde68a",
        backgroundColor: "#fffbeb",
    },

    running: {
        borderColor: "#bbf7d0",
        backgroundColor: "#f0fdf4",
    },

    expired: {
        borderColor: "#fecaca",
        backgroundColor: "#fef2f2",
    },

    // ⭐ 5분 이하 강조 색
    warning: {
        borderColor: "#f87171",
        backgroundColor: "#fee2e2",
    },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    // ⭐ 가벼운 느낌 (핵심)
    tableNo: {
        color: "#111827",
        fontSize: 22,
        fontWeight: "400",   // ⭐ 얇게
        letterSpacing: 0.5,  // ⭐ 여유
    },

    badge: {
        fontSize: 10,
        fontWeight: "600",
        paddingHorizontal: 7,
        paddingVertical: 4,
        borderRadius: 999,
    },

    emptyBadge: {
        color: "#64748b",
        backgroundColor: "#f1f5f9",
    },

    seatedBadge: {
        color: "#a16207",
        backgroundColor: "#fef3c7",
    },

    runningBadge: {
        color: "#15803d",
        backgroundColor: "#dcfce7",
    },

    expiredBadge: {
        color: "#b91c1c",
        backgroundColor: "#fee2e2",
    },

    warningBadge: {
        color: "#991b1b",
        backgroundColor: "#fee2e2",
    },

    time: {
        color: "#334155",
        fontSize: 13,
        fontWeight: "600",
        marginTop: 10,
    },

    expiredTime: {
        color: "#dc2626",
    },

    quickArea: {
        flexDirection: "row",
        gap: 6,
        marginTop: "auto",
    },

    quickButton: {
        flex: 1,
        backgroundColor: "#f8fafc",
        borderWidth: 1,
        borderColor: "#e2e8f0",
        borderRadius: 12,
        paddingVertical: 7,
        alignItems: "center",
    },

    smallQuickButton: {
        flex: 1,
        backgroundColor: "#f8fafc",
        borderWidth: 1,
        borderColor: "#e2e8f0",
        borderRadius: 12,
        paddingVertical: 7,
        alignItems: "center",
    },

    quickText: {
        color: "#334155",
        fontSize: 11,
        fontWeight: "600",
    },
});