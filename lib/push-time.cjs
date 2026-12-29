// Compute the user's calendar date and clock time, including daylight-saving changes.
function localPushTime(now, timezone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const value = type => parts.find(part => part.type === type).value;
  return {
    date: `${value("year")}-${value("month")}-${value("day")}`,
    due: Number(value("hour")) >= 19,
  };
}
module.exports = { localPushTime };
