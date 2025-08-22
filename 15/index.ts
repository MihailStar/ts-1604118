const electricityUserData = {
  readings: 95,
  units: 'kWt',
  mode: 'double',
};

const waterUserData = {
  readings: 3,
  units: 'm3',
};

const electricityRate = 0.45;
const waterRate = 2;

/** [electricity, water] */
const monthPayments: [number, number] = [0, 0];

const calculatePayments = (
  elData: {
    readings: number;
    mode: string;
  },
  wData: {
    readings: number;
  },
  elRate: number,
  wRate: number
): void => {
  if (elData.mode === 'double' && elData.readings < 50) {
    monthPayments[0] = elData.readings * elRate * 0.7;
  } else {
    monthPayments[0] = elData.readings * elRate;
  }

  monthPayments[1] = wData.readings * wRate;
};

calculatePayments(
  electricityUserData,
  waterUserData,
  electricityRate,
  waterRate
);

const sendInvoice = (
  [electricity, water]: [number, number],
  elData: {
    readings: number;
    units: string;
  },
  wData: {
    readings: number;
    units: string;
  }
): string => {
  const text = `    Hello!
    This month you used ${elData.readings} ${elData.units} of electricity
    It will cost: ${electricity}€

    This month you used ${wData.readings} ${wData.units} of water
    It will cost: ${water}€`;

  return text;
};

console.log(sendInvoice(monthPayments, electricityUserData, waterUserData));
