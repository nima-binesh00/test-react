import { render, screen } from "@testing-library/react";
import ListOfLi from "../components/2-ListOfLi/ListOfLi.jsx";

describe("test Text component", () => {
  test("renders Welcome To APS", () => {
    render(<ListOfLi usernames={["john", "sam", "jasem", "tom"]} />);
    const numberlist = screen.getAllByRole("listitem");
    expect(numberlist).toHaveLength(4);
  });
});
