import type { House } from "../../types/task";
import { houses } from "../../utils/houses";

interface WelcomeHeaderProps {
  house: House | null;
}

function WelcomeHeader({ house }: WelcomeHeaderProps) {
  return (
    <header className="welcome-header">

      <h1>Bentornato, {house ? houses[house].name : "Mago"}!</h1>

      <p>
        Missioni facili come un Lumos...
      </p>

    </header>
  );
}

export default WelcomeHeader;
