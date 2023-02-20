export const getTakt = (id) => {
  switch (id) {
    case 1:
      return "Tip žaluzije";

    case 2:
      return "Specifikacija vodil in distančnikov";

    case 3:
      return "Specifikacija mask in nosilcev";

    case 4:
      return "Krmiljenje in elektronika";
  }
};

export const getStatusString = (str) => {
  switch (str) {
    case "inProgress":
      return "V izvajanju";

    case "paused":
      return "Pavzirano";

    case "finished":
      return "Zaključen";

    case "none":
      return "Brez statusa";
  }
};
