interface ClothesWarehouse {
  jackets: 'empty' | number;
  hats: 'empty' | number;
  socks: 'empty' | number;
  pants: 'empty' | number;
}

interface StationeryWarehouse {
  scissors: 'empty' | number;
  paper: 'empty' | boolean;
}

interface AppliancesWarehouse {
  dishwashers: 'empty' | number;
  cookers: 'empty' | number;
  mixers: 'empty' | number;
}

interface TotalWarehouse
  extends ClothesWarehouse,
    StationeryWarehouse,
    AppliancesWarehouse {
  deficit: boolean;
  date: Date;
}

const totalData: TotalWarehouse = {
  jackets: 5,
  hats: 'empty',
  socks: 'empty',
  pants: 15,
  scissors: 15,
  paper: true,
  dishwashers: 3,
  cookers: 'empty',
  mixers: 14,
  deficit: false,
  date: new Date(),
};

function printReport(data: TotalWarehouse): string {
  const emptyPositions: string[] = Object.entries(data)
    .filter(([, value]) => value === 'empty')
    .map(([key]) => key);

  if (emptyPositions.length) {
    return `We need this items: ${emptyPositions.join(', ')}`;
  }

  return 'Everything fine';
}

console.log(printReport(totalData));
