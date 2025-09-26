/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { Payment } from '../models/Payment';
import type { PaymentCreate } from '../models/PaymentCreate';
import type { PaymentUpdate } from '../models/PaymentUpdate';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
@Injectable({
    providedIn: 'root',
})
export class DefaultService {
    constructor(public readonly http: HttpClient) {}
    /**
     * Lista todos os pagamentos agendados
     * @returns Payment Lista de pagamentos
     * @throws ApiError
     */
    public getPayments(): Observable<Array<Payment>> {
        console.log('passou')
        return __request(OpenAPI, this.http, {
            method: 'GET',
            url: '/payments',
        });
    }
    /**
     * Cria um novo pagamento
     * @param requestBody
     * @returns Payment Pagamento criado
     * @throws ApiError
     */
    public postPayments(
        requestBody: PaymentCreate,
    ): Observable<Payment> {
        return __request(OpenAPI, this.http, {
            method: 'POST',
            url: '/payments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Busca um pagamento por ID
     * @param id
     * @returns Payment Pagamento encontrado
     * @throws ApiError
     */
    public getPayments1(
        id: string,
    ): Observable<Payment> {
        return __request(OpenAPI, this.http, {
            method: 'GET',
            url: '/payments/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Pagamento não encontrado`,
            },
        });
    }
    /**
     * Atualiza um pagamento
     * @param id
     * @param requestBody
     * @returns Payment Pagamento atualizado
     * @throws ApiError
     */
    public putPayments(
        id: string,
        requestBody: PaymentUpdate,
    ): Observable<Payment> {
        return __request(OpenAPI, this.http, {
            method: 'PUT',
            url: '/payments/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Remove um pagamento
     * @param id
     * @returns void
     * @throws ApiError
     */
    public deletePayments(
        id: string,
    ): Observable<void> {
        return __request(OpenAPI, this.http, {
            method: 'DELETE',
            url: '/payments/{id}',
            path: {
                'id': id,
            },
        });
    }
}
