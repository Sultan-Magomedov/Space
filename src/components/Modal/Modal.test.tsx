import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, render, userEvent } from "../../../test-utils";
import { Text, Image, Button, Center, Flex } from "@mantine/core";
import Modal from "./Modal";
import "@testing-library/jest-dom";

describe("Modal component", () => {
  const selectedCard = {
    links: { mission_patch: "#" },
    rocket: { rocket_name: "Falcon" },
    flight_number: 1,
    mission_name: "Starlink",
    details: "text",
  };
  const mockCloseModal = vi.fn();
  let modalRoot: HTMLDivElement;

  beforeEach(() => {
    modalRoot = document.createElement("div");
    modalRoot.id = "modal";
    document.body.appendChild(modalRoot);
  });

  afterEach(() => {
    document.body.removeChild(modalRoot);
  });
  it("image should be displayed", () => {
    render(
      <Modal isOpen={true}>
        <Flex justify="space-between" align="center">
          <Text mt="md">{selectedCard.mission_name}</Text>
          <Button variant="transparent" color="black" onClick={mockCloseModal}>
            x
          </Button>
        </Flex>
        <Center m={15}>
          <Image
            src={selectedCard.links?.mission_patch}
            alt={selectedCard.rocket?.rocket_name}
            height={160}
            h={220}
            w={220}
          />
        </Center>
        <Text mt="md">Mission Name:</Text>
        <Text c="dimmed">{selectedCard.mission_name}</Text>
        <Text mt="md">Rocket name:</Text>
        <Text c="dimmed">{selectedCard.rocket?.rocket_name}</Text>
        <Text mt="md">Details:</Text>
        <Text c="dimmed">{selectedCard.details}</Text>
      </Modal>
    );
    const image = screen.getByRole("img");
    expect(image).toBeInTheDocument();
    expect(image.getAttribute("src")).toBe("#");
    expect(image.getAttribute("alt")).toBe("Falcon");
  });
  it("the mission name and the rocket name should be displayed", () => {
    render(
      <Modal isOpen={true}>
        <Flex justify="space-between" align="center">
          <Text mt="md">{selectedCard.mission_name}</Text>
          <Button variant="transparent" color="black" onClick={mockCloseModal}>
            x
          </Button>
        </Flex>
        <Center m={15}>
          <Image
            src={selectedCard.links?.mission_patch}
            alt={selectedCard.rocket?.rocket_name}
            height={160}
            h={220}
            w={220}
          />
        </Center>
        <Text mt="md">Mission Name:</Text>
        <Text c="dimmed">{selectedCard.mission_name}</Text>
        <Text mt="md">Rocket name:</Text>
        <Text c="dimmed">{selectedCard.rocket?.rocket_name}</Text>
        <Text mt="md">Details:</Text>
        <Text c="dimmed">{selectedCard.details}</Text>
      </Modal>
    );
    const starlinkElements=screen.getAllByText(/starlink/i)
    expect(screen.getByText(/falcon/i)).toBeInTheDocument();
    expect(starlinkElements[1]).toBeInTheDocument();
    expect(screen.getByText(/text/i)).toBeInTheDocument();
  });
  it("the close button should be displayed", () => {
    render(
      <Modal isOpen={true}>
        <Flex justify="space-between" align="center">
          <Text mt="md">{selectedCard.mission_name}</Text>
          <Button variant="transparent" color="black" onClick={mockCloseModal}>
            x
          </Button>
        </Flex>
        <Center m={15}>
          <Image
            src={selectedCard.links?.mission_patch}
            alt={selectedCard.rocket?.rocket_name}
            height={160}
            h={220}
            w={220}
          />
        </Center>
        <Text mt="md">Mission Name:</Text>
        <Text c="dimmed">{selectedCard.mission_name}</Text>
        <Text mt="md">Rocket name:</Text>
        <Text c="dimmed">{selectedCard.rocket?.rocket_name}</Text>
        <Text mt="md">Details:</Text>
        <Text c="dimmed">{selectedCard.details}</Text>
      </Modal>
    );
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("it should call closeModal when the close button is clicked", async () => {
    render(
      <Modal isOpen={true}>
        <Flex justify="space-between" align="center">
          <Text mt="md">{selectedCard.mission_name}</Text>
          <Button variant="transparent" color="black" onClick={mockCloseModal}>
            x
          </Button>
        </Flex>
        <Center m={15}>
          <Image
            src={selectedCard.links?.mission_patch}
            alt={selectedCard.rocket?.rocket_name}
            height={160}
            h={220}
            w={220}
          />
        </Center>
        <Text mt="md">Mission Name:</Text>
        <Text c="dimmed">{selectedCard.mission_name}</Text>
        <Text mt="md">Rocket name:</Text>
        <Text c="dimmed">{selectedCard.rocket?.rocket_name}</Text>
        <Text mt="md">Details:</Text>
        <Text c="dimmed">{selectedCard.details}</Text>
      </Modal>
    );
    const button = screen.getByRole("button");
    await userEvent.click(button);
    expect(mockCloseModal).toHaveBeenCalledTimes(1);
  });
});
