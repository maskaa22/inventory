import { EN } from "../constants";

export const getLocale = () => {
  const language = localStorage.getItem("language") || "ru";

  return language === EN ? "en-US" : "ru-RU";
};

export const formatDate = (date: string, numericMonth = false) => {
  const parsedDate = new Date(date);

  const locale = getLocale();

  return {
    short: `${parsedDate.toLocaleDateString(locale, {
      day: "2-digit",
    })} / ${parsedDate.toLocaleDateString(locale, {
      month: "2-digit",
    })}`,
    full: `${parsedDate.toLocaleDateString(locale, {
      day: "2-digit",
    })} / ${parsedDate.toLocaleDateString(locale, {
      month: numericMonth ? "2-digit" : "short",
    })} / ${parsedDate.getFullYear()}`,
  };
};

export const formatMonth = (date: Date) => {
  const month = date.toLocaleDateString(getLocale(), { month: "short" });
  return month.charAt(0).toUpperCase() + month.slice(1);
};

export const formatTime = (date: Date) => {
  return date.toLocaleTimeString(getLocale(), {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};
