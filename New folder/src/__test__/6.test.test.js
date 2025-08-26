import { render, screen, fireEvent } from "@testing-library/react";
import TodoContainer from "../components/6-TodoApp/TodoContainer";
import App from "../App";

describe("LiveInput component", () => {
  test("renders an input with the correct placeholder", () => {
    render(<TodoContainer />);
  });
  test("renders a single todo item when form is submitted once", () => {
    render(<TodoContainer />);
    const input = screen.getByRole("textbox");
    const sub = screen.getByRole("button");
    fireEvent.change(input, { target: { value: "nima" } });
    fireEvent.click(sub);
    const todoItems = screen.getAllByRole("listitem");
    expect(todoItems).toHaveLength(1);
    expect(todoItems[0].textContent).toBe("nima");
  });
  test("renders a single todo item when form is submitted once", () => {
    render(<TodoContainer />);
    const input = screen.getByRole("textbox");
    const sub = screen.getByRole("button");
    const todos = ["Buy milk", "Walk dog", "Do homework"];
    todos.forEach((todo) => {
      fireEvent.change(input, { target: { value: todo } });
      fireEvent.click(sub);
    });
    const todoItems = screen.getAllByRole("listitem");

    expect(todoItems).toHaveLength(todos.length);

    todos.forEach((todo, index) => {
      expect(todoItems[index].textContent).toBe(todo);
    });
  });
});
