export const formatDate = (date: string, numericMonth = false) => {
  const parsedDate = new Date(date);

  return {
    short: `${parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
    })} / ${parsedDate.toLocaleDateString("en-US", {
      month: "2-digit"
    })}`,
    full: `${parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
    })} / ${parsedDate.toLocaleDateString("en-US", {
      month: numericMonth ? "2-digit" : "short",
    })} / ${parsedDate.getFullYear()}`,
  };
};

export const formatMonth = (date: Date) => {
  return date.toLocaleDateString("en-GB", { month: "short" }).toUpperCase();
};

export const formatTime = (date: Date) => {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};
