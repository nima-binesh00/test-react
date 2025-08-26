import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../components/4-Login/Login.jsx";

describe("Login component", () => {
  test("renders a button", () => {
    render(<Login />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  test("button shows 'login' initially", () => {
    render(<Login />);
    const button = screen.getByRole("button");
    expect(button.textContent).toBe("login");
  });

  test("button text changes to 'logout' when clicked", () => {
    render(<Login />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(button.textContent).toBe("logout");
  });
});
