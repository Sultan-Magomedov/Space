import { describe, expect, it, vi } from "vitest";
import { screen, render, userEvent } from "../../../test-utils";
import MyCard from "./Card";
import "@testing-library/jest-dom";

describe("Card component", () => {
  const Launch = {
    links: { mission_patch_small: "#" },
    rocket: { rocket_name: "Falcon" },
    flight_number: 1,
    mission_name: "Starlink",
    details: "text",
  };
  const mockOpenModal = vi.fn();

  it("image should be displayed", () => {
    render(<MyCard launch={Launch} openModal={mockOpenModal} />);
    const image = screen.getByRole("img");
    expect(image).toBeInTheDocument();
    expect(image.getAttribute("src")).toBe("#");
    expect(image.getAttribute("alt")).toBe("Falcon");
  });
  it("the mission name and the rocket name should be displayed", () => {
    render(<MyCard launch={Launch} openModal={mockOpenModal} />);
    expect(screen.getByText(/falcon/i)).toBeInTheDocument();
    expect(screen.getByText(/starlink/i)).toBeInTheDocument();
  });
  it("the see more button should be displayed", () => {
    render(<MyCard launch={Launch} openModal={mockOpenModal} />);
    const button = screen.getByText(/see more/i);
    expect(button).toBeInTheDocument();
  });

  it("it should call openModal when the see more button is clicked", async () => {
    render(<MyCard launch={Launch} openModal={mockOpenModal} />);
    const button = screen.getByText(/see more/i);
    await userEvent.click(button);
    expect(mockOpenModal).toHaveBeenCalledTimes(1);
    expect(mockOpenModal).toHaveBeenCalledWith({
      links: { mission_patch_small: "#" },
      rocket: { rocket_name: "Falcon" },
      flight_number: 1,
      mission_name: "Starlink",
      details: "text",
    });
  });
});
