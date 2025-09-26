/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PaymentUpdate = {
    amount?: number;
    scheduledDate?: string;
    status?: PaymentUpdate.status;
};
export namespace PaymentUpdate {
    export enum status {
        PENDING = 'pending',
        COMPLETED = 'completed',
        CANCELED = 'canceled',
    }
}

