export const BASIC_TIME = 90 * 60 * 1000;
export const MAIN_TIME = 60 * 60 * 1000;
export const SIDE_TIME = 30 * 60 * 1000;

export const formatRemainingTime = (endTime: number | null, now: number) => {
    if (!endTime) return "--:--";

    const diff = endTime - now;

    if (diff <= 0) return "시간 종료";

    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};