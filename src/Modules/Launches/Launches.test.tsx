import {describe, expect, it} from "vitest";
import { screen, render} from "../../../test-utils";
import "@testing-library/jest-dom";
import Launches from "./Launches";

describe("Launches component", () => {
  it("the title should be displayed", () => {
    render(<Launches/>);
    expect(screen.getByText(/spacex launches 2020/i)).toBeInTheDocument();
  });
});
