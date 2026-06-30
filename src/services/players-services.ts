
import { PlayerModel } from "../models/player-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";
import { StatisticsModel } from "../models/statistics-model";

export const getPlayerService = async () => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null; 

    if(data){
        response = await HttpResponse.ok(data);
    }else{
        response = await HttpResponse.noContent();
    }

    return response;
};

export const getPlayerByIdService = async (id: Number) => {
    //PEDIR PARA O REPOSITORIO
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;

    if (data){
        response = HttpResponse.ok(data);
    }else{
        response = HttpResponse.badRequest()
    };

    return response;
};

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if(Object.keys(player).length !== 0){
        await PlayerRepository.insertPlayer(player);

        response = await HttpResponse.created();
    }else{
        response = await HttpResponse.badRequest();
    };

    return response;
};

export const deletePlayerService = async (id: Number) => {
    const deleted = await PlayerRepository.deleteOnePlayer(id);

    if (!deleted) {
        return await HttpResponse.badRequest();
    }else {
            return await HttpResponse.ok({message: "deleted"});
    };
};

export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {

    const data = await PlayerRepository.findAndModifyPlayer(id, statistics);

    if (!data){
        return await HttpResponse.badRequest();
    }

    return await HttpResponse.ok(data);

};