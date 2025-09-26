/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Payment = {
    id: string;
    userId: string;
    amount: number;
    currency: string;
    scheduledDate: string;
    status: Payment.status;
};
export namespace Payment {
    export enum status {
        PENDING = 'pending',
        COMPLETED = 'completed',
        CANCELED = 'canceled',
    }
}

