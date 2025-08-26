// UserTable.test.jsx
import { render, screen, waitFor } from "@testing-library/react";
import UserTable from "../components/7-UserTable/UserTable";
import fetchMock from "jest-fetch-mock";
import data from "./data.json";
beforeAll(() => {
  fetchMock.enableMocks();
});

beforeEach(() => {
  fetch.resetMocks();
});

describe("UserTable component", () => {
  test("fetches and displays all users with correct columns", async () => {
    const mockUsers = data;
    fetch.mockResponseOnce(JSON.stringify(mockUsers));

    render(<UserTable />);

    const rows = await waitFor(() => screen.getAllByTestId("user-row"));

    expect(rows).toHaveLength(mockUsers.length);

    rows.forEach((row, index) => {
      expect(row).toHaveTextContent(mockUsers[index].id.toString());
      expect(row).toHaveTextContent(mockUsers[index].name);
      expect(row).toHaveTextContent(mockUsers[index].email);
      expect(row).toHaveTextContent(mockUsers[index].phone);
    });
  });
});
