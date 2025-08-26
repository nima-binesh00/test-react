import { render, screen } from "@testing-library/react";
import Greet from "../components/3-Greet/Greet.jsx";

describe("Greet component", () => {
  test("renders default text when no name is passed", () => {
    render(<Greet />);
    const text = screen.getByText("hello");
    expect(text).toBeInTheDocument();
  });

  test("renders correct text when name is passed", () => {
    render(<Greet name="Nima" />);
    const text = screen.getByText("hello Nima");
    expect(text).toBeInTheDocument();
  });
});
