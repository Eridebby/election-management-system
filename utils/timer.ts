export function countDown(
  durationInSeconds: number,
  callback: (data: CountdownData) => void
): void {
  let timeLeft = durationInSeconds;

  const intervalId = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(intervalId);
      callback({ elapsed: true, timeLeft: "00:00" });
    } else {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      const formattedTimeLeft = `${String(minutes).padStart(2, "0")}:${String(
        seconds
      ).padStart(2, "0")}`;
      callback({ elapsed: false, timeLeft: formattedTimeLeft });
      timeLeft--;
    }
  }, 1000);
}

interface CountdownData {
  elapsed: boolean;
  timeLeft: string;
}
