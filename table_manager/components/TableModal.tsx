import { useState } from "react";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { Table } from "@/types/table";
import { formatRemainingTime } from "@/utils/timeUtils";

interface Props {
    table: Table | null;
    now: number;
    onClose: () => void;
    onSeat: (id: number) => void;
    onServeFood: (id: number) => void;
    onAddMain: (id: number) => void;
    onAddSide: (id: number) => void;
    onEditTime: (id: number, minutes: number) => void;
    onReset: (id: number) => void;
}

export default function TableModal({
    table,
    now,
    onClose,
    onSeat,
    onServeFood,
    onAddMain,
    onAddSide,
    onEditTime,
    onReset,
}: Props) {
    const [minutes, setMinutes] = useState("");

    if (!table) return null;

    const handleEditTime = () => {
        const value = Number(minutes);
        if (isNaN(value) || value < 0) return;

        onEditTime(table.id, value);
        setMinutes("");
        onClose();
    };

    const remainingTime = formatRemainingTime(table.endTime, now);

    return (
        <Modal visible={!!table} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.popup}>
                    <View style={styles.topBar}>
                        <View>
                            <Text style={styles.caption}>TABLE</Text>
                            <Text style={styles.title}>{table.label}</Text>
                        </View>

                        <Pressable onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeText}>×</Text>
                        </Pressable>
                    </View>

                    <View style={styles.timerCard}>
                        <Text style={styles.timerLabel}>남은 이용 시간</Text>
                        <Text style={styles.timerText}>{remainingTime}</Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>빠른 작업</Text>

                        <View style={styles.actionGrid}>
                            <Pressable
                                style={styles.actionButton}
                                onPress={() => {
                                    onSeat(table.id);
                                    onClose();
                                }}
                            >
                                <Text style={styles.actionEmoji}>🪑</Text>
                                <Text style={styles.actionText}>착석</Text>
                            </Pressable>

                            <Pressable
                                style={styles.actionButton}
                                onPress={() => {
                                    onServeFood(table.id);
                                    onClose();
                                }}
                            >
                                <Text style={styles.actionEmoji}>🍽️</Text>
                                <Text style={styles.actionText}>음식 제공</Text>
                            </Pressable>

                            <Pressable
                                style={styles.actionButton}
                                onPress={() => {
                                    onAddMain(table.id);
                                    onClose();
                                }}
                            >
                                <Text style={styles.actionEmoji}>🍲</Text>
                                <Text style={styles.actionText}>메인 +1시간</Text>
                            </Pressable>

                            <Pressable
                                style={styles.actionButton}
                                onPress={() => {
                                    onAddSide(table.id);
                                    onClose();
                                }}
                            >
                                <Text style={styles.actionEmoji}>🥟</Text>
                                <Text style={styles.actionText}>사이드 +30분</Text>
                            </Pressable>
                        </View>
                    </View>

                    <View style={styles.editCard}>
                        <Text style={styles.sectionTitle}>시간 직접 수정</Text>

                        <View style={styles.editRow}>
                            <TextInput
                                style={styles.input}
                                placeholder="분 단위 입력"
                                placeholderTextColor="#94a3b8"
                                keyboardType="numeric"
                                value={minutes}
                                onChangeText={setMinutes}
                            />

                            <Pressable style={styles.editButton} onPress={handleEditTime}>
                                <Text style={styles.editText}>적용</Text>
                            </Pressable>
                        </View>
                    </View>

                    <Pressable
                        style={styles.resetButton}
                        onPress={() => {
                            onReset(table.id);
                            onClose();
                        }}
                    >
                        <Text style={styles.resetText}>퇴실 처리 및 초기화</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.22)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    popup: {
        width: "100%",
        maxWidth: 430,
        backgroundColor: "#ffffff",
        borderRadius: 28,
        padding: 22,
        shadowColor: "#0f172a",
        shadowOpacity: 0.16,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 12 },
        elevation: 8,
    },
    topBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 18,
    },
    caption: {
        color: "#94a3b8",
        fontSize: 12,
        fontWeight: "900",
        letterSpacing: 1.5,
    },
    title: {
        color: "#0f172a",
        fontSize: 38,
        fontWeight: "900",
        marginTop: 2,
    },
    closeButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: "#f1f5f9",
        justifyContent: "center",
        alignItems: "center",
    },
    closeText: {
        color: "#475569",
        fontSize: 28,
        fontWeight: "700",
        lineHeight: 30,
    },
    timerCard: {
        backgroundColor: "#f8fafc",
        borderWidth: 1,
        borderColor: "#e2e8f0",
        borderRadius: 22,
        padding: 18,
        marginBottom: 18,
    },
    timerLabel: {
        color: "#64748b",
        fontSize: 13,
        fontWeight: "800",
        marginBottom: 6,
    },
    timerText: {
        color: "#0f172a",
        fontSize: 34,
        fontWeight: "900",
    },
    section: {
        marginBottom: 16,
    },
    sectionTitle: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "900",
        marginBottom: 10,
    },
    actionGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 10,
    },
    actionButton: {
        width: "48%",
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#e2e8f0",
        borderRadius: 18,
        paddingVertical: 15,
        alignItems: "center",
    },
    actionEmoji: {
        fontSize: 22,
        marginBottom: 6,
    },
    actionText: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "900",
    },
    editCard: {
        backgroundColor: "#f8fafc",
        borderWidth: 1,
        borderColor: "#e2e8f0",
        borderRadius: 20,
        padding: 14,
        marginBottom: 12,
    },
    editRow: {
        flexDirection: "row",
        gap: 8,
    },
    input: {
        flex: 1,
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 15,
        paddingHorizontal: 14,
        fontSize: 15,
        fontWeight: "700",
    },
    editButton: {
        backgroundColor: "#0f172a",
        paddingHorizontal: 22,
        justifyContent: "center",
        borderRadius: 15,
    },
    editText: {
        color: "#ffffff",
        fontSize: 14,
        fontWeight: "900",
    },
    resetButton: {
        backgroundColor: "#fef2f2",
        borderWidth: 1,
        borderColor: "#fecaca",
        paddingVertical: 16,
        borderRadius: 18,
    },
    resetText: {
        color: "#dc2626",
        fontSize: 15,
        fontWeight: "900",
        textAlign: "center",
    },
});