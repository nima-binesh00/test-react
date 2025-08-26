import { render, screen, fireEvent } from "@testing-library/react";
import LiveInput from "../components/5-LiveInput/LiveInput.jsx";

describe("LiveInput component", () => {
  test("renders an input with the correct placeholder", () => {
    render(<LiveInput />);
    const input = screen.getByPlaceholderText("Enter a text"); // بررسی placeholder
    expect(input).toBeInTheDocument();
  });

  test("renders an h2 element", () => {
    render(<LiveInput />);
    const h2 = screen.getByRole("heading");
    expect(h2).toBeInTheDocument();
  });

  test("h2 displays the text typed into the input", () => {
    render(<LiveInput />);
    const input = screen.getByPlaceholderText("Enter a text");
    const h2 = screen.getByRole("heading");

    fireEvent.change(input, { target: { value: "nima" } });

    expect(h2.textContent).toBe("nima");
  });
});
