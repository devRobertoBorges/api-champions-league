import { Request, Response} from "express";
import * as service from "../services/players-services";


export const getPlayer = async (req: Request, res: Response) => {

    const HttpResponse = await service.getPlayerService();

    
    res.status(HttpResponse.statusCode).json(HttpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const HttpResponse = await service.getPlayerByIdService(id);
    res.status(HttpResponse.statusCode).json(HttpResponse.body);
};

export const postPlayer = async(req:Request, res:Response) => {
    const bodyValue = req.body;
    const httpResponse = await service.createPlayerService(bodyValue);

    if(httpResponse){
        res.status(httpResponse.statusCode).json(httpResponse.body);
    };
};