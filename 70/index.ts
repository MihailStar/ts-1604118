enum TransferStatus {
  Pending = 'pending',
  Rejected = 'rejected',
  Completed = 'completed',
}

enum ErrorMessage {
  NotFound = 'Not found: 404',
  NotEnoughSpace = 'Not enough space: 507',
  Forbidden = 'Forbidden: 403',
}

interface Transfer {
  path: string;
  data: string[];
  date?: Date;
  start: (p: string, d: string[]) => string;
  stop: (reason: string) => string;
}

interface TransferError {
  message: ErrorMessage;
}

class SingleFileTransfer implements Transfer, TransferError {
  transferStatus: TransferStatus = TransferStatus.Pending;
  path: string;
  data: string[];
  date?: Date;
  message: ErrorMessage;

  checkTransferStatus(): string {
    return `Status: ${this.transferStatus}`;
  }

  public start(p: string, d: string[]): string {
    return `Start. Date: ${Date()}`;
  }

  public stop(reason: string): string {
    return `Stop. Reason: ${reason}. Date: ${Date()}`;
  }

  public forTest(message?: ErrorMessage): string {
    return `Status: ${TransferStatus.Rejected}. Message: ${
      message === undefined ? this.message : message
    }`;
  }
}

new SingleFileTransfer();
