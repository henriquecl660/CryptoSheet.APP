import axios from 'axios';
import {toast } from 'react-toastify';

let baseHeader: any = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': `*`,
        'Access-Control-Allow-Credentials': 'true',
        'Accept-Language': 'pt-BR'
}


export const Get = async (baseUrl: string, endpoint: string, queryStringContent: string, accessToken?: string ) =>  { 
    if(accessToken != null || accessToken != undefined || accessToken != ""){ 
        Object.assign(baseHeader, { ['Authorization']: `Bearer ${accessToken} `})
    }
    const api = axios.create({
        baseURL: baseUrl,
        headers: baseHeader,
        timeout: 10000
    });
    try{
        const response = await api.get(endpoint.concat(queryStringContent), {  validateStatus: () => true} )
        return response;
    }
    catch(error){
        toast.error(`Erro ao carregar a requisição, erro: ${error}`)
    }
}


export const Post = async (baseUrl: string, endpoint: string, jsonContent: object, accessToken?: string  ) =>  {
    if(accessToken != null && accessToken != undefined && accessToken != ""){ 
        Object.assign(baseHeader, { ['Authorization']: `Bearer ${accessToken} `})
    }
    else{

    }
    const api = axios.create({
        baseURL: baseUrl,
        headers: baseHeader,
        timeout: 10000
    });
    try{
        const response = await api.post(endpoint, jsonContent, {  validateStatus: () => true} )
        return response;
    }
    catch(error){
        toast.error(`Erro ao carregar a requisição, erro: ${error}`)    
    }
}

export async function Put (baseUrl: string, endpoint: string, jsonContent: object, accessToken?: string )  { 
    if(accessToken != null || accessToken != undefined || accessToken != ""){ 
        Object.assign(baseHeader, { ['Authorization']: `Bearer ${accessToken} `})
    }
    const api = axios.create({
        baseURL: baseUrl,
        headers: baseHeader,
        timeout: 10000
    });


    try{
        const response = await api.put(endpoint, jsonContent)
        console.log(`response: ${response}`)
        return response;
    }
    catch(error){
        toast.error(`Erro ao carregar a requisição, erro: ${error}`)
    }
}

export const Delete = async (baseUrl: string, endpoint: string, queryStringContent: string) =>  { 
    const api = axios.create({
        baseURL: baseUrl,
        headers: baseHeader,
        timeout: 10000
    });
    try{
        const response = await api.delete(endpoint.concat(queryStringContent), {  validateStatus: () => true} )
        return response;
    }
    catch(error){
        toast.error(`Erro ao carregar a requisição, erro: ${error}`)
    }
}

export const PostFormData = async (baseUrl: string, endpoint: string, formDataContent: FormData, accessToken?: string  ) =>  { 
    if(accessToken != null || accessToken != undefined || accessToken != ""){ 
        Object.assign(baseHeader, { ['Authorization']: `Bearer ${accessToken} `})
    }
    
    Object.assign(baseHeader, { ['Content-Type']: "multipart/form-data" })
    const api = axios.create({
        baseURL: baseUrl,
        headers: baseHeader,
        timeout: 10000
    });
    try{
        const response = await api.post(endpoint, formDataContent)
        Object.assign(baseHeader, { ['Content-Type']: "application/json" }, {  validateStatus: () => true} )
        return response;
    }
    catch(error){
        toast.error(`Erro ao carregar a requisição, erro: ${error}`)
    }
}