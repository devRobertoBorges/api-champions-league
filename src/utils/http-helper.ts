interface HttpResponse  {
    statusCode: number;
    body: any;
}

export const ok = async (data:any): Promise<HttpResponse> => {
    return{
        statusCode: 200,
        body: data,
    };
};

export const noContent = async (): Promise<HttpResponse> => {
    return{
        statusCode: 204,
        body: null
    };
};

export const badRequest = async (): Promise<HttpResponse> => {
    return {
        statusCode: 404,
        body: {
            message: "error: ID NOT FUND"
        }
    };
}; 

export const created = async (): Promise<HttpResponse> => {
    return {
        statusCode:201,
        body: {
            message: "successful"
        }
    };
};