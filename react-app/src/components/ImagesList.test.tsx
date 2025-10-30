import { ImagesList } from "./ImagesList";
import {render, screen} from "@testing-library/react";

describe('ImagesList testing', () => {
    it('should render images', () => {
        render(<ImagesList />)

        const heading = screen.getByRole('heading')
        expect(heading).toBeInTheDocument();
    });
});
