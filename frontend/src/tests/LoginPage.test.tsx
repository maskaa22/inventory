import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/auth/slice";
import LoginPage from "../pages/LoginPage";
import { AUTH } from "../constants";
import { I18nextProvider } from "react-i18next";
import i18n from "../i18n";

describe("LoginPage", () => {
  it("should keep login button disabled when form is empty", () => {
    const store = configureStore({
      reducer: {
        [AUTH]: authReducer,
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <I18nextProvider i18n={i18n}>
            <LoginPage />
          </I18nextProvider>
        </MemoryRouter>
      </Provider>,
    );

    const loginButton = screen.getByRole("button", { name: /ввойти/i });

    expect(loginButton).toBeDisabled();

    expect(screen.getByLabelText(/почта/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/пароль/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/почта/i), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByLabelText(/пароль/i), {
      target: { value: "12345" },
    });

    expect(loginButton).toBeEnabled();

    expect(store.getState().auth.loading).toBe(false);
  });
});
