import { Card, Text, Image, Button, Center } from "@mantine/core";
import "@mantine/core/styles.css";
import type { LaunchType } from "../../types";


interface MyCardProps {
launch:LaunchType
openModal:(launch:LaunchType)=>void
}

function MyCard({ launch,openModal }: MyCardProps) {
 
  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Center m={15}>
        <Image src={launch.links?.mission_patch_small} alt={launch.rocket?.rocket_name} height={160} h={160} w={160} />
      </Center>
      <Text mt="md">{launch.mission_name}</Text>
      <Text mt="md" c="dimmed">
        {launch.rocket?.rocket_name}
      </Text>
      <Button
        variant="filled"
        color="blue"
        mt="md"
        radius="md"
        onClick={() => openModal(launch)}
      >
        See more
      </Button>
    </Card>
  );
}

export default MyCard;
