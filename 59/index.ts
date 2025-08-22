type FitnessClub = {
  clubName: string;
  location: string;
  classes: {
    name: string;
    startsAt: `${string}:${string} ${'AM' | 'PM'}`;
    duration: number;
  }[];
  futureClasses: (Omit<FitnessClub['classes'][number], 'startsAt'> & {
    willStartsAt: FitnessClub['classes'][number]['startsAt'];
  })[];
  currClients: {
    name: string;
    age: number | '-';
    gender: 'male' | 'female';
    timeLeft: `${number} month`;
  }[];
  exClients: (Omit<FitnessClub['currClients'][number], 'timeLeft'> & {
    makeCallFor: Date;
  })[];
  /*
  futureClients: (Pick<FitnessClub['currClients'][number], 'name'> & {
    makeCallFor: Date;
  })[];
  */
  futureClients: (Omit<
    FitnessClub['currClients'][number],
    'age' | 'gender' | 'timeLeft'
  > & {
    makeCallFor: Date;
  })[];
};

const fitnessClubCenter: FitnessClub = {
  clubName: 'Fitness club Center',
  location: 'central ave. 45, 5th floor',
  classes: [
    {
      name: 'yoga',
      startsAt: '8:00 AM',
      duration: 60,
    },
    {
      name: 'trx',
      startsAt: '11:00 AM',
      duration: 45,
    },
    {
      name: 'swimming',
      startsAt: '3:00 PM',
      duration: 70,
    },
  ],
  futureClasses: [
    {
      name: 'boxing',
      willStartsAt: '6:00 PM',
      duration: 40,
    },
    {
      name: 'breath training',
      willStartsAt: '8:00 PM',
      duration: 30,
    },
  ],
  currClients: [
    {
      name: 'John Smith',
      age: '-',
      gender: 'male',
      timeLeft: '1 month',
    },
    {
      name: 'Alise Smith',
      age: 35,
      gender: 'female',
      timeLeft: '3 month',
    },
    {
      name: 'Ann Sonne',
      age: 24,
      gender: 'female',
      timeLeft: '5 month',
    },
  ],
  exClients: [
    {
      name: 'Tom Smooth',
      age: 50,
      gender: 'male',
      makeCallFor: new Date('2023-08-12'),
    },
  ],
  futureClients: [
    {
      name: 'Maria',
      makeCallFor: new Date('2023-07-10'),
    },
  ],
};

interface IForm {
  login: string;
  password: string;
}

const validationData: {
  [Key in keyof IForm]:
    | { isValid: true }
    | { isValid: false; errorMsg: string };
} = {
  login: { isValid: false, errorMsg: 'At least 3 characters' },
  password: { isValid: true },
};

interface ISlider {
  container?: string;
  numberOfSlides?: number;
  speed?: 300 | 500 | 700;
  direction?: 'horizontal' | 'vertical';
  dots?: boolean;
  arrows?: boolean;
  animationName?: string;
}

function createSlider({
  container = '',
  numberOfSlides = 1,
  speed = 300,
  direction = 'horizontal',
  dots = true,
  arrows = true,
}: ISlider = {}): void {
  console.log(container, numberOfSlides, speed, direction, dots, arrows);
}

createSlider();

interface ICustomSlider
  extends Required<Omit<ISlider, 'animationName' | 'speed'>> {
  speed: number;
}

const customSliderOptions: ICustomSlider = {
  container: 'id',
  numberOfSlides: 4,
  speed: 1100,
  direction: 'horizontal',
  dots: true,
  arrows: true,
};

function createCustomSlider(options: ICustomSlider): void {
  if ('container' in options) {
    console.log(options);
  }
}

createCustomSlider(customSliderOptions);
