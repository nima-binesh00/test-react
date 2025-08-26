import { render, screen } from "@testing-library/react";
import Text from "../components/1-Text/Text.jsx";

describe("test Text component", () => {
  test("renders Welcome To APS", () => {
    render(<Text headingText="Hello" />);
    const welcome = screen.getByText("Welcome To APS");
    expect(welcome).toBeInTheDocument();
  });

  test("renders headingText prop", () => {
    render(<Text headingText="nima" />);
    const heading = screen.getByText("nima");
    expect(heading).toBeInTheDocument();
  });
});
