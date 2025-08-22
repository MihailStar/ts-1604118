interface IPhone {
  company: string;
  number: number;
}

interface IMobilePhone extends IPhone {
  size: string;
  companyPartner: IPhone['company'];
  manufactured: Date;
}

const data: IMobilePhone[] = [
  {
    company: 'Nokia',
    number: 1285637,
    size: '5.5',
    companyPartner: 'MobileNokia',
    manufactured: new Date('2022-09-01'),
  },
  {
    company: 'Samsung',
    number: 4356637,
    size: '5.0',
    companyPartner: 'SamMobile',
    manufactured: new Date('2021-11-05'),
  },
  {
    company: 'Apple',
    number: 4552833,
    size: '5.7',
    companyPartner: 'no data',
    manufactured: new Date('2022-05-24T12:00:00'),
  },
];

interface IPhonesManufacturedAfterDate extends IMobilePhone {
  initialDate: string;
}

function filterPhonesByDate<K extends keyof IMobilePhone>(
  phones: IMobilePhone[],
  key: K,
  initial: string
): IPhonesManufacturedAfterDate[] {
  if (key === 'manufactured') {
    const startDate = new Date(initial);

    return phones
      .filter((phone) => phone.manufactured.valueOf() > startDate.valueOf())
      .map((phone) => ({ ...phone, initialDate: initial }));
  }

  return [];
}

console.log(filterPhonesByDate(data, 'manufactured', '2022-01-01'));
