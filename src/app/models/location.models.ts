import { Info } from "./info.models";

export interface LocationResponse {
    info: Info;
    results: Location[];
}

export interface Location {
    id: number;
    name: string;
    type: string;
    dimension: string;
    residents: string[]; 
    url: string;
    created: string;
}
