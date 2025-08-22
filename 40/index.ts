interface AvailableData {
  animal: 'cat' | 'dog' | 'bird';
  breed: string;
  sterilized?: string;
  location: string;
  age?: number;
}

interface Available {
  status: 'available';
  data: AvailableData;
}

interface NotAvailableData {
  message: string;
  nextUpdateIn: Date;
}

interface NotAvailable {
  status: 'not available';
  data: NotAvailableData;
}

type ServerResponse = Available | NotAvailable;

function isAvailable(response: ServerResponse): response is Available {
  return response.status === 'available';
}

function checkAnimalData(response: ServerResponse): AvailableData | string {
  if (isAvailable(response)) {
    return response.data;
  }

  const { message, nextUpdateIn } = response.data;

  return `${message}, you can try in ${nextUpdateIn.toString()}`;
}

console.log(
  checkAnimalData({
    status: 'available',
    data: { animal: 'cat', breed: '', location: '' },
  })
);
