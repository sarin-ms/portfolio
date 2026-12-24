import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import contributions from "./contributions.json";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const start = Date.parse(contributions.start);
const firstRow = new Date(start).getUTCDay() + 1;
const weeks = Math.ceil((firstRow - 1 + contributions.counts.length) / 7);
const days = contributions.counts.map((count, index) => {
  const date = dateFormat.format(start + index * 86400000);
  const level = [1, 5, 10, 15].filter((threshold) => count >= threshold).length;
  return { count, date, level };
});

const total = days.reduce((sum, day) => sum + day.count, 0);
const activeDays = days.filter((day) => day.count > 0).length;
let streak = 0;
let bestStreak = 0;
for (const day of days) {
  streak = day.count ? streak + 1 : 0;
  bestStreak = Math.max(bestStreak, streak);
}

export default function Activity() {
  const [selectedDay, setSelectedDay] = useState(null);

  function inspectDay(event) {
    const day = days[event.target.dataset.index];
    if (day) setSelectedDay(day);
  }

  return (
    <section className="insights" aria-label="GitHub activity">
      <div className="github">
        <a href="https://github.com/sarin-ms" target="_blank" rel="noopener">
          <FaGithub aria-hidden /> GitHub <LuArrowUpRight aria-hidden />
        </a>
        <span>
          {selectedDay ? `${selectedDay.date} · ${selectedDay.count}` : contributions.period}
        </span>
      </div>
      <div
        className="calendar"
        style={{ "--first-row": firstRow, "--weeks": weeks }}
        role="img"
        aria-label={`Daily contributions, ${contributions.period}. ${total} contributions on ${activeDays} days.`}
        onPointerOver={inspectDay}
        onPointerLeave={() => setSelectedDay(null)}
      >
        {days.map(({ date, level }, index) => (
          <span key={date} data-index={index} className={`level-${level}`} />
        ))}
      </div>
      <div className="stats">
        <div>
          <strong>{total}</strong>
          <span>Contributions</span>
        </div>
        <div>
          <strong>{activeDays}</strong>
          <span>Active days</span>
        </div>
        <div>
          <strong>{bestStreak}d</strong>
          <span>Best streak</span>
        </div>
      </div>
    </section>
  );
}
