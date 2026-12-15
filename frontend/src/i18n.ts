import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { EN, ORDERS, PRODUCTS, RU } from "./constants";

const savedLanguage = localStorage.getItem("language");

const initialLanguage =
  savedLanguage === RU || savedLanguage === EN ? savedLanguage : RU;

i18n.use(initReactI18next).init({
  resources: {
    [EN]: {
      translation: {
        settings: {
          title: "Settings",
          language: "Language",
          account: "Account",
          logout: "Log out",
        },
        menu: {
          [ORDERS]: "Order",
          groups: "Groups",
          [PRODUCTS]: "Products",
          users: "Users",
          settings: "Settings",
        },
        header: {
          search: "Search",
          activeSessions: "Active sessions:",
        },
        ordersLanguage: {
          title: "Orders",
        },
        productsLanguage: {
          title: "Products",
        },
        orderLanguage: {
          title: "Products",
        },
        productLanguage: {
          status: {
            available: "Available",
            repair: "Under repair",
          },
          condition: {
            new: "New",
            used: "Used",
          },
        },
        orderDetails: {
          title: "Add product",
        },
        modal: {
          title: "Are you sure you want to delete this receipt?",
          buttonYes: "DELETE",
          buttonNo: "CANCEL",
        },
        notFound: {
          title: "Page not found",
          text: "Unfortunately, the page you are looking for does not exist.",
        },
        validation: {
          emailRequired: "Email is required",
          emailInvalid: "Please enter a valid email address",
          passwordRequired: "Password is required",
          passwordMin: "Password must contain at least 4 characters",
          nameRequired: "Name is required",
          nameMin: "Name must contain at least 2 characters",
        },
      },
    },
    [RU]: {
      translation: {
        settings: {
          title: "Настройки",
          language: "Язык",
          account: "Аккаунт",
          logout: "Выход",
        },
        menu: {
          [ORDERS]: "Приход",
          groups: "Группы",
          [PRODUCTS]: "Продукти",
          users: "Пользователи",
          settings: "Настройки",
        },
        header: {
          search: "Поиск",
          activeSessions: "Активные сессии:",
        },
        ordersLanguage: {
          title: "Приходы",
        },
        productsLanguage: {
          title: "Продукты",
        },
        orderLanguage: {
          title: "Продукта",
        },
        productLanguage: {
          status: {
            available: "Свободен",
            repair: "В ремонте",
          },
          condition: {
            new: "Новый",
            used: "Б / У",
          },
        },
        orderDetails: {
          title: "Добавить продукт",
        },
        modal: {
          title: "Вы уверены, что хотите удалить этот приход?",
          buttonYes: "УДАЛИТЬ",
          buttonNo: "ОТМЕНИТЬ",
        },
        notFound: {
          title: "Страница не найдена",
          text: "К сожалению, страница, которую вы ищете, не существует.",
        },
        validation: {
          emailRequired: "Необходимо указать адрес электронной почты",
          emailInvalid: "Введите корректный адрес электронной почты",
          passwordRequired: "Требуется пароль",
          passwordMin: "Не менее 4 символов",
          nameRequired: "Необходимо указать имя",
          nameMin: "Не менее 2 символов",
        },
      },
    },
  },
  lng: initialLanguage,
  fallbackLng: RU,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
