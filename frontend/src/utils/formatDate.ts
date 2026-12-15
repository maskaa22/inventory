export const formatDate = (date: string, numericMonth = false) => {
  const parsedDate = new Date(date);

  return {
    short: `${parsedDate.toLocaleDateString("ru-RU", {
      day: "2-digit",
    })} / ${parsedDate.toLocaleDateString("ru-RU", {
      month: "2-digit"
    })}`,
    full: `${parsedDate.toLocaleDateString("ru-RU", {
      day: "2-digit",
    })} / ${parsedDate.toLocaleDateString("ru-RU", {
      month: numericMonth ? "2-digit" : "short",
    })} / ${parsedDate.getFullYear()}`,
  };
};

export const formatMonth = (date: Date) => {
  const month = date.toLocaleDateString("ru-RU", { month: "short" });
  return month.charAt(0).toUpperCase() + month.slice(1);
};

export const formatTime = (date: Date) => {
  return date.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};
