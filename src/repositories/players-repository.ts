import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Lionel Messi",
    club: "Inter Miami",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 82,
      Shooting: 90,
      Passing: 91,
      Dribbling: 94,
      Defending: 35,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Al-Nassr",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 79,
      Shooting: 92,
      Passing: 78,
      Dribbling: 85,
      Defending: 34,
      Physical: 77,
    },
  },
  {
    id: 3,
    name: "Kylian Mbappé",
    club: "Real Madrid",
    nationality: "France",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 97,
      Shooting: 90,
      Passing: 80,
      Dribbling: 92,
      Defending: 36,
      Physical: 78,
    },
  },
  {
    id: 4,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 89,
      Shooting: 94,
      Passing: 70,
      Dribbling: 81,
      Defending: 45,
      Physical: 90,
    },
  },
  {
    id: 5,
    name: "Vinícius Júnior",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 95,
      Shooting: 84,
      Passing: 79,
      Dribbling: 92,
      Defending: 29,
      Physical: 69,
    },
  },
  {
    id: 6,
    name: "Neymar Jr",
    club: "Santos",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 87,
      Pace: 86,
      Shooting: 83,
      Passing: 86,
      Dribbling: 91,
      Defending: 37,
      Physical: 61,
    },
  },
  {
    id: 7,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "Midfielder",
    statistics: {
      Overall: 90,
      Pace: 73,
      Shooting: 86,
      Passing: 94,
      Dribbling: 87,
      Defending: 65,
      Physical: 78,
    },
  },
  {
    id: 8,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 90,
      Pace: 80,
      Shooting: 82,
      Passing: 84,
      Dribbling: 88,
      Defending: 78,
      Physical: 83,
    },
  },
  {
    id: 9,
    name: "Rodri",
    club: "Manchester City",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 91,
      Pace: 66,
      Shooting: 80,
      Passing: 88,
      Dribbling: 84,
      Defending: 87,
      Physical: 85,
    },
  },
  {
    id: 10,
    name: "Luka Modrić",
    club: "AC Milan",
    nationality: "Croatia",
    position: "Midfielder",
    statistics: {
      Overall: 86,
      Pace: 73,
      Shooting: 76,
      Passing: 89,
      Dribbling: 88,
      Defending: 71,
      Physical: 67,
    },
  },
  {
    id: 11,
    name: "Mohamed Salah",
    club: "Liverpool",
    nationality: "Egypt",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 91,
      Shooting: 88,
      Passing: 81,
      Dribbling: 89,
      Defending: 45,
      Physical: 75,
    },
  },
  {
    id: 12,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 69,
      Shooting: 93,
      Passing: 84,
      Dribbling: 82,
      Defending: 49,
      Physical: 82,
    },
  },
  {
    id: 13,
    name: "Robert Lewandowski",
    club: "Barcelona",
    nationality: "Poland",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 75,
      Shooting: 91,
      Passing: 79,
      Dribbling: 86,
      Defending: 44,
      Physical: 83,
    },
  },
  {
    id: 14,
    name: "Lamine Yamal",
    club: "Barcelona",
    nationality: "Spain",
    position: "Forward",
    statistics: {
      Overall: 86,
      Pace: 90,
      Shooting: 80,
      Passing: 82,
      Dribbling: 90,
      Defending: 31,
      Physical: 63,
    },
  },
  {
    id: 15,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 87,
      Pace: 80,
      Shooting: 73,
      Passing: 86,
      Dribbling: 89,
      Defending: 71,
      Physical: 69,
    },
  },
  {
    id: 16,
    name: "Federico Valverde",
    club: "Real Madrid",
    nationality: "Uruguay",
    position: "Midfielder",
    statistics: {
      Overall: 89,
      Pace: 88,
      Shooting: 82,
      Passing: 84,
      Dribbling: 84,
      Defending: 80,
      Physical: 88,
    },
  },
  {
    id: 17,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Netherlands",
    position: "Defender",
    statistics: {
      Overall: 89,
      Pace: 78,
      Shooting: 60,
      Passing: 71,
      Dribbling: 72,
      Defending: 91,
      Physical: 87,
    },
  },
  {
    id: 18,
    name: "Rúben Dias",
    club: "Manchester City",
    nationality: "Portugal",
    position: "Defender",
    statistics: {
      Overall: 88,
      Pace: 67,
      Shooting: 39,
      Passing: 69,
      Dribbling: 68,
      Defending: 89,
      Physical: 87,
    },
  },
  {
    id: 19,
    name: "Alisson Becker",
    club: "Liverpool",
    nationality: "Brazil",
    position: "Goalkeeper",
    statistics: {
      Overall: 89,
      Pace: 50,
      Shooting: 18,
      Passing: 65,
      Dribbling: 40,
      Defending: 20,
      Physical: 86,
    },
  },
  {
    id: 20,
    name: "Thibaut Courtois",
    club: "Real Madrid",
    nationality: "Belgium",
    position: "Goalkeeper",
    statistics: {
      Overall: 89,
      Pace: 46,
      Shooting: 17,
      Passing: 68,
      Dribbling: 45,
      Defending: 18,
      Physical: 85,
    },
  },
];

export const findAllPlayers = async(): Promise<PlayerModel[]> => {
    return database;
};

export const findPlayerById = async(id: Number): Promise<PlayerModel | undefined> => {
    return database.find( player => player.id === id)
};

export const insertPlayer = async (player: PlayerModel) => {
    database.push(player);
};

export const deleteOnePlayer = async (id: Number) => {
    const index = database.findIndex (p => p.id === id);

    if(index === -1){
      return false;
    };

    database.splice(index, 1);

    return true;
};

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel): Promise<PlayerModel | undefined> => {
    const playerIndex = database.findIndex( player => player.id === id);

    if(playerIndex === -1){
      return undefined ;
    };

    database[playerIndex].statistics = statistics;

    return database[playerIndex];
};

