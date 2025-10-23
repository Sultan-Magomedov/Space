import { Text, Image, Button, Center, SimpleGrid, Flex } from "@mantine/core";
import "@mantine/core/styles.css";
import { useState, useEffect, useReducer, useCallback } from "react";
import ky from "ky";
import MyCard from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import type { LaunchType, LaunchesAction, LaunchesState } from "../../types";

const initialState: LaunchesState = {
  selectedCard: null,
  isOpen: false,
};

const reducer = (
  state: LaunchesState,
  action: LaunchesAction
): LaunchesState => {
  switch (action.type) {
    case "SELECT_CARD":
      return { ...state, selectedCard: action.payload };
    case "OPEN_MODAL":
      return { ...state, isOpen: true };
    case "CLOSE_MODAL":
      return { ...state, isOpen: false, selectedCard: null };
    default:
      return state;
  }
};

function Launches() {
  const [launches, setLaunches] = useState<LaunchType[]>([]);

  const getLaunches = async () => {
    try {
      const data: LaunchType[] = await ky(
        "https://api.spacexdata.com/v3/launches?launch_year=2020"
      ).json();
      console.log(data);
      setLaunches(data);
    } catch (err: unknown) {
      if (err instanceof Error) console.log(err.message);
    }
  };

  useEffect(() => {
    getLaunches();
  }, []);

  const [state, dispatch] = useReducer(reducer, initialState);
  const { selectedCard, isOpen } = state;

  const openModal = useCallback(
    (card: LaunchType) => {
      dispatch({ type: "SELECT_CARD", payload: card });
      dispatch({ type: "OPEN_MODAL" });
    },
    [dispatch]
  );

  const closeModal = useCallback(() => {
    dispatch({ type: "CLOSE_MODAL" });
  }, [dispatch]);

  return (
    <>
      <h1>SpaceX Launches 2020</h1>
      <SimpleGrid cols={3}>
        {launches.map((launch) => (
          <MyCard
            key={launch.flight_number}
            launch={launch}
            openModal={openModal}
          />
        ))}
      </SimpleGrid>
      <Modal isOpen={isOpen}>
        {selectedCard && (
          <>
            <Flex justify="space-between" align="center">
              <Text mt="md">{selectedCard.mission_name}</Text>
              <Button variant="transparent" color="black" onClick={closeModal}>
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
          </>
        )}
      </Modal>
    </>
  );
}

export default Launches;
