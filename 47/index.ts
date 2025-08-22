interface PlayerHours {
  total: number;
  inMenu: number;
}

interface PlayerData<
  Game extends string | number,
  Hours extends string | number | PlayerHours
> {
  game: Game;
  hours: Hours;
  server: string;
}

const player1: PlayerData<string, number> = {
  game: 'CS:GO',
  hours: 300,
  server: 'basic',
};

const player2: PlayerData<number, string> = {
  game: 2048,
  hours: '300 h.',
  server: 'arcade',
};

const player3: PlayerData<string, PlayerHours> = {
  game: 'Chess',
  hours: {
    total: 500,
    inMenu: 50,
  },
  server: 'chess',
};

interface Figure {
  name: 'circle' | 'line' | 'rect' | 'triangle';
}

interface AmountOfFigures {
  squares: number;
  circles: number;
  triangles: number;
  others: number;
}

function calculateAmountOfFigures<F extends Figure>(
  figures: F[]
): AmountOfFigures {
  const result: AmountOfFigures = {
    squares: 0,
    circles: 0,
    triangles: 0,
    others: 0,
  };

  figures.forEach((figure) => {
    switch (figure.name) {
      case 'circle':
        result.circles += 1;
        break;
      case 'rect':
        result.squares += 1;
        break;
      case 'triangle':
        result.triangles += 1;
        break;
      default:
        result.others += 1;
        break;
    }
  });

  return result;
}

interface ExtendedFigure extends Figure {
  [key: PropertyKey]: unknown;
}

const data: ExtendedFigure[] = [
  {
    name: 'rect',
    data: { a: 5, b: 10 },
  },
  {
    name: 'rect',
    data: { a: 6, b: 11 },
  },
  {
    name: 'triangle',
    data: { a: 5, b: 10, c: 14 },
  },
  {
    name: 'line',
    data: { l: 15 },
  },
  {
    name: 'circle',
    data: { r: 10 },
  },
  {
    name: 'circle',
    data: { r: 5 },
  },
  {
    name: 'rect',
    data: { a: 15, b: 7 },
  },
  {
    name: 'triangle',
  },
];

console.log(calculateAmountOfFigures(data));
