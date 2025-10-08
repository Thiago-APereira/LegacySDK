import axios, { AxiosHeaders } from 'axios'
import type { AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios'
import authenticate from '../functions/authentication'
import Token from '../Types/Token'
import Config from '../Types/Config'
import fso from 'fso'

export default class LegacySDK {
    axiosClient: AxiosInstance
    authData: Token

    config: Config

    constructor(config: Config) {
        if (config) {
            this.config = config
        } else {
            throw new Error('Config object is required')
        }

        const axiosConfig: AxiosRequestConfig = {
            baseURL: this.config.baseURL
        }
        // initialize empty token
        this.authData = { access_token: '', token_type: 'Bearer', expires_in: 0, scope: '' }
        this.axiosClient = axios.create(axiosConfig)
    }

    async init() {

        await this.authenticate()
        // Request interceptor ensures each request has a valid Authorization header.
        this.axiosClient.interceptors.request.use(
            async (config: InternalAxiosRequestConfig) => {
                await this.getToken()
                config.headers.Authorization = `${this.authData.token_type} ${this.authData.access_token}`
            
                return config
            },
            error => Promise.reject(error),
        )
    }
    async authenticate(){
    // Calls auth function, updates authData and returns access_token
    const payload: Config = {
        baseURL: this.axiosClient.defaults.baseURL || '',
        CLIENT_ID: this.config.CLIENT_ID,
        CLIENT_SECRET: this.config.CLIENT_SECRET
    }
    const token = await authenticate(payload)
    this.authData = token
}

    async getToken() {
        if (this.authData.expires_in) {
            const expiresAt = new Date(this.authData.expires_in * 1000)
            if (expiresAt > new Date() && this.authData.access_token) {
                return this.authData.access_token
            }
        }
        await this.authenticate()
    }
}
